(function () {
    const FILLER_ONLY_RX = /^(yes|yeah|yep|yup|ok|okay|k|sure|right|alright|hmm+|uh+|ah+|got it|understood|understand|makes sense|sounds good|will do|noted)[\s.!?।]*$/i;

    let tpSteps = [];
    let tpIndex = 0;
    let tpRecognizer = null;
    let tpListening = false;
    let currentQAItem = null;

    function isFillerOnly(text) {
        const clean = (text || "").replace(/\s+/g, " ").trim();
        return !clean || FILLER_ONLY_RX.test(clean);
    }

    function normalizeText(str) {
        return (str || "")
            .toLowerCase()
            .replace(/<[^>]*>/g, " ")
            .replace(/[^a-z0-9\s]/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    function escapeHTML(s) {
        return (s || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    // Keep actual <img> tags & safe inline formatting intact (no replacing images with <code>)
    function sanitizeInlineHTML(html, keepImages = true) {
        const box = document.createElement("div");
        box.innerHTML = html || "";

        box.querySelectorAll("script, style, iframe, object, embed, audio, video").forEach((n) => n.remove());

        if (!keepImages) {
            box.querySelectorAll("img").forEach((img) => img.remove());
        } else {
            box.querySelectorAll("img").forEach((img) => {
                img.classList.add("img-fluid");
                if (!img.closest(".tp-img-scroll")) {
                    const wrap = document.createElement("div");
                    wrap.className = "tp-img-scroll";
                    img.parentNode.insertBefore(wrap, img);
                    wrap.appendChild(img);
                }
            });
        }

        box.querySelectorAll("code").forEach((c) => {
            if (!c.closest("pre")) c.classList.add("tp-inline-code");
        });

        return box.innerHTML.trim();
    }

    function splitHTMLByRealFullStop(html) {
        const cleanHtml = sanitizeInlineHTML(html, false);
        if (!cleanHtml) return [];

        const protectedTokens = [];
        const protect = (match) => {
            const key = `@@TP_${protectedTokens.length}@@`;
            protectedTokens.push(match);
            return key;
        };

        let work = cleanHtml
            .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, protect)
            .replace(/<[^>]+>/g, protect)
            .replace(/\b(?:e\.g|i\.e|vs|mr|mrs|ms|dr|prof|no|fig|etc)\./gi, protect)
            .replace(/\b\d+\.\d+\b/g, protect)
            .replace(/\b(?:https?:\/\/|www\.)[^\s<]+/gi, protect);

        return work
            .split(/(?<=[.!?।])(?=\s+|$)/)
            .map((part) =>
                part
                    .replace(/@@TP_(\d+)@@/g, (_, i) => protectedTokens[Number(i)])
                    .trim()
            )
            .filter((part) => {
                const plain = part.replace(/<[^>]+>/g, "").trim();
                return plain && !isFillerOnly(plain);
            });
    }

    function extractAllCodeBlocksHTML(answerHtml) {
        const box = document.createElement("div");
        box.innerHTML = answerHtml || "";
        const pres = Array.from(box.querySelectorAll("pre"));
        if (!pres.length) return "";
        return pres
            .map((pre) => {
                const codeText = (pre.textContent || "").replace(/\r\n/g, "\n").trim();
                if (!codeText) return "";
                return `<div class="tp-code-wrap"><pre class="code-block tp-code-scroll"><code>${escapeHTML(codeText)}</code></pre></div>`;
            })
            .filter(Boolean)
            .join("");
    }

    function extractAllImagesHTML(answerHtml) {
        const box = document.createElement("div");
        box.innerHTML = answerHtml || "";
        const imgs = Array.from(box.querySelectorAll("img"));
        if (!imgs.length) return "";
        return imgs
            .map((img) => {
                const src = escapeHTML(img.getAttribute("src") || "");
                const alt = escapeHTML(img.getAttribute("alt") || "Answer image");
                if (!src) return "";
                return `<div class="tp-img-scroll"><img src="${src}" alt="${alt}"></div>`;
            })
            .filter(Boolean)
            .join("");
    }

    function buildStepsForQA(qaItem) {
        const steps = [];
        const qHtml = qaItem && qaItem.question ? sanitizeInlineHTML(qaItem.question, false) : "";
        const codeAddon = qaItem ? extractAllCodeBlocksHTML(qaItem.answer) : "";

        // Step 0: Question ONLY
        steps.push({
            type: "question",
            html: `<div class="tp-question-line">Q: ${qHtml}</div>`
        });

        const wrapper = document.createElement("div");
        wrapper.innerHTML = (qaItem && qaItem.answer) || "";

        const blockNodes = Array.from(
            wrapper.querySelectorAll("p, li, pre, .edit_image, img, h1, h2, h3, h4, h5, h6, dt, dd")
        );
        const sources = blockNodes.length ? blockNodes : [wrapper];
        const seen = new Set();

        for (const el of sources) {
            if (el.closest("pre") && el.tagName.toLowerCase() !== "pre") continue;
            if (el.closest(".edit_image") && el.tagName.toLowerCase() !== "div") continue;
            if (seen.has(el)) continue;

            const tag = el.tagName.toLowerCase();
            if (tag === "pre") {
                seen.add(el);
                const codeText = (el.textContent || "").replace(/\r\n/g, "\n").trim();
                if (codeText) {
                    steps.push({
                        type: "code",
                        html: `<div class="tp-code-wrap"><pre class="code-block tp-code-scroll"><code>${escapeHTML(codeText)}</code></pre></div>`
                    });
                }
                continue;
            }

            if (tag === "img" || el.classList.contains("edit_image")) {
                seen.add(el);
                const imgHtml = extractAllImagesHTML(el.outerHTML || "");
                if (imgHtml) {
                    steps.push({ type: "image", html: imgHtml });
                }
                continue;
            }

            const inner = sanitizeInlineHTML(el.innerHTML || "", false);
            if (!inner) continue;

            const isBullet = tag === "li" || /^[-•*]\s+/.test(inner.replace(/<[^>]+>/g, ""));
            const sentences = splitHTMLByRealFullStop(inner);

            for (const s of sentences) {
                const prefix = isBullet && !/^[-•*]\s+/.test(s.replace(/<[^>]+>/g, "")) ? "• " : "";
                steps.push({
                    type: "text",
                    html: `<span class="tp-line">${prefix}${s}</span>`
                });
            }
            seen.add(el);
        }

        // Attach code block to Step 1 (first answer line) so ArrowDown drops Question & shows Answer + Code at top
        if (codeAddon && steps.length > 1) {
            steps[1].html = steps[1].html + codeAddon;
            steps[1].type = "code";
        }

        return steps;
    }

    function renderFullAnswerDrawer(qaItem) {
        const drawer = document.getElementById("tp-full-answer-drawer");
        const title = document.getElementById("tp-drawer-title");
        const body = document.getElementById("tp-drawer-body");
        if (!drawer || !title || !body || !qaItem) return;

        title.innerHTML = sanitizeInlineHTML(qaItem.question || "", false);
        body.innerHTML = sanitizeInlineHTML(qaItem.answer || "", true);
        drawer.classList.add("active");
    }

    function findBestLocalQA(query) {
        if (!Array.isArray(window.QA_DATA) || !window.QA_DATA.length) return null;
        const qNorm = normalizeText(query);
        if (!qNorm || isFillerOnly(qNorm)) return null;

        const qTokens = qNorm.split(" ").filter(Boolean);
        let best = null;

        for (let i = 0; i < window.QA_DATA.length; i++) {
            const item = window.QA_DATA[i];
            const titleNorm = normalizeText(item.question);
            const titleTokens = new Set(titleNorm.split(" ").filter(Boolean));
            let overlap = 0;
            for (const t of qTokens) {
                if (titleTokens.has(t)) overlap++;
            }
            let score = overlap / Math.max(qTokens.length, 1);
            if (titleNorm.includes(qNorm) || qNorm.includes(titleNorm)) score += 0.5;

            if (!best || score > best.score) {
                best = { item, index: i + 1, score };
            }
        }

        return best && best.score >= 0.45 ? best : null;
    }

    function renderQuestionsScrollBox(filterQuery = "") {
        const box = document.getElementById("tp-questions-scroll-box");
        if (!box || !Array.isArray(window.QA_DATA)) return;

        const qNorm = normalizeText(filterQuery);
        const list = window.QA_DATA
            .map((item, idx) => ({ item, index: idx + 1 }))
            .filter(({ item }) => {
                if (!qNorm) return true;
                return normalizeText(item.question).includes(qNorm) || normalizeText(item.answer).includes(qNorm);
            });

        box.innerHTML = list.map(({ item, index }) => `
            <button type="button" class="accordion-button collapsed w-100 text-start border-bottom"
                data-qa-index="${index}">
                <span class="me-2 fw-bold text-primary">${index}.</span>
                <span class="flex-grow-1">${sanitizeInlineHTML(item.question, false)}</span>
            </button>
        `).join("");
    }

    function renderHorizontalStep(nextIdx) {
        const strip = document.getElementById("tp-horizontal-strip");
        const counter = document.getElementById("tp-counter");
        const content = document.getElementById("tp-step-content");
        if (!strip || !counter || !content || !tpSteps.length) return;

        tpIndex = Math.max(0, Math.min(nextIdx, tpSteps.length - 1));
        const current = tpSteps[tpIndex];

        document.body.classList.add("tp-strip-open");
        strip.classList.add("active");
        strip.classList.toggle("is-code", current.type === "code");
        counter.textContent = `${tpIndex}/${Math.max(0, tpSteps.length - 1)}`;
        content.innerHTML = current.html;

        const codeBox = content.querySelector(".tp-code-scroll");
        if (codeBox) codeBox.scrollTop = 0;
    }

    function openAnswerInTeleprompter(qaItem) {
        if (!qaItem) return;
        currentQAItem = qaItem;
        tpSteps = buildStepsForQA(qaItem);
        renderHorizontalStep(0);
        renderFullAnswerDrawer(qaItem);
    }

    window.tpToggleQuestionsBox = function () {
        const box = document.getElementById("tp-questions-scroll-box");
        if (!box) return;
        const collapsed = box.classList.toggle("collapsed");
        document.body.classList.toggle("tp-dock-collapsed", collapsed);
    };

    window.tpToggleDrawer = function () {
        const drawer = document.getElementById("tp-full-answer-drawer");
        if (!drawer) return;
        if (drawer.classList.contains("active")) {
            drawer.classList.remove("active");
        } else if (currentQAItem) {
            renderFullAnswerDrawer(currentQAItem);
        }
    };

    window.tpHideStrip = function () {
        const strip = document.getElementById("tp-horizontal-strip");
        if (strip) strip.classList.remove("active");
        document.body.classList.remove("tp-strip-open");
    };

    window.tpToggleListen = function () {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const btn = document.getElementById("tp-voice-btn");
        if (!SpeechRecognition) return;

        if (tpListening && tpRecognizer) {
            tpRecognizer.stop();
            return;
        }

        tpRecognizer = new SpeechRecognition();
        tpRecognizer.lang = "en-IN";
        tpRecognizer.interimResults = false;
        tpRecognizer.continuous = true;

        tpRecognizer.onstart = () => {
            tpListening = true;
            if (btn) btn.classList.add("listening");
        };

        tpRecognizer.onresult = (event) => {
            const last = event.results[event.results.length - 1];
            const transcript = (last && last[0] ? last[0].transcript : "").trim();
            if (!transcript || isFillerOnly(transcript)) return;

            const input = document.getElementById("tp-search-input");
            if (input) input.value = transcript;
            renderQuestionsScrollBox(transcript);

            const match = findBestLocalQA(transcript);
            if (match) openAnswerInTeleprompter(match.item);
        };

        tpRecognizer.onend = () => {
            tpListening = false;
            if (btn) btn.classList.remove("listening");
        };

        tpRecognizer.start();
    };

    document.addEventListener("DOMContentLoaded", () => {
        renderQuestionsScrollBox("");

        const input = document.getElementById("tp-search-input");
        const scrollBox = document.getElementById("tp-questions-scroll-box");
        const accordion = document.getElementById("accordionFlushExample");

        if (input) {
            input.addEventListener("input", () => {
                const q = input.value.trim();
                renderQuestionsScrollBox(q);

                const appInput = document.getElementById("myInput");
                if (appInput) {
                    appInput.value = q;
                    if (typeof handleSearch === "function") handleSearch(false);
                }
                if (!q || isFillerOnly(q)) return;
                const match = findBestLocalQA(q);
                if (match) openAnswerInTeleprompter(match.item);
            });
        }

        if (scrollBox) {
            scrollBox.addEventListener("click", (e) => {
                const btn = e.target.closest("[data-qa-index]");
                if (!btn) return;
                const idx = Number(btn.dataset.qaIndex) - 1;
                const qaItem = window.QA_DATA && window.QA_DATA[idx];
                if (qaItem) openAnswerInTeleprompter(qaItem);
            });
        }

        if (accordion) {
            accordion.addEventListener("click", (e) => {
                const btn = e.target.closest(".accordion-button");
                if (!btn) return;
                const idxMatch = btn.textContent.trim().match(/^(\d+)\./);
                if (!idxMatch) return;
                const qaItem = window.QA_DATA && window.QA_DATA[Number(idxMatch[1]) - 1];
                if (qaItem) openAnswerInTeleprompter(qaItem);
            });
        }

        document.addEventListener("keydown", (e) => {
            const active = document.activeElement;
            if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA")) return;
            if (!tpSteps.length) return;

            const strip = document.getElementById("tp-horizontal-strip");
            if (!strip || !strip.classList.contains("active")) return;

            if (e.key === "ArrowDown") {
                e.preventDefault();
                renderHorizontalStep(tpIndex + 1);
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                renderHorizontalStep(tpIndex - 1);
            } else if (e.key === "Escape") {
                window.tpHideStrip();
            }
        });
    });
})();
