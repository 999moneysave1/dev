// Shared Navigation Links
const NAV_LINKS = [
    { label: "All", href: "all.html" },
    { label: "HTML", href: "html.html" },
    { label: "CSS", href: "css.html" },
    { label: "GitHub & Bootstrap", href: "github-bootstrap.html" },
    { label: "Bootstrap & Node.js", href: "Bootstrap 5.html" },
    { label: "JavaScript", href: "javaScript.html" },
    { label: "jQuery", href: "jQuery.html" },
    { label: "React", href: "react.html" },
    { label: "PHP", href: "php.html" },
    { label: "RestAPI", href: "api.html" },
    { label: "WordPress", href: "wordPress.html" },
    { label: "Bootstrap PDF", href: "pdf.html", target: "_blank" }
];

const STOP_WORDS = new Set([
    "a", "an", "the", "is", "are", "was", "were", "am", "be", "been",
    "what", "which", "who", "whom", "where", "when", "why", "how",
    "in", "on", "at", "to", "for", "of", "from", "by", "with", "about",
    "do", "does", "did", "can", "could", "should", "would", "will",
    "you", "your", "me", "my", "we", "explain", "define", "tell", "show",
    "give", "please", "and", "or", "vs", "versus",
    "kya", "hota", "hoti", "hote", "hai", "hain", "kaise", "kare", "karte",
    "karna", "batao", "bataiye", "samjhao", "aur", "ka", "ke", "ki", "ko", "mein"
]);

const AI_SYSTEM_PROMPT = `You are a friendly Senior Full-Stack Developer with 6+ years of real-world production experience (HTML, CSS, Bootstrap, JavaScript, jQuery, React, Node.js, Express, PHP, MySQL, MongoDB, REST APIs, WordPress, Git).
Answer the user's question clearly in this exact structure:
1. **Simple Layman Explanation**: Explain as if to a beginner using a relatable real-life analogy.
2. **6-Year Experienced Full-Stack Dev Perspective**: How it actually works under the hood, why we use it in production, and common mistakes to avoid.
3. **Practical Code Example**: Short, clean, real-world code snippet.
4. **Interview Quick Tip**: 1-2 crisp lines to impress an interviewer.

Language rule: If the user asks in Hindi or Hinglish, reply in easy Hinglish (simple Hindi + English technical terms). Otherwise reply in clear, simple English.`;

let currentCategory = "All";
let searchQuery = "";
let allExpanded = false;
let isVoiceSearchMode = false;
let recognitionInstance = null;
let isListening = false;
let activeSpeakBtn = null;
let lastAIQuestionAsked = "";

// 1. Render Navbar + AI Settings Modal + AI Answer Container
function renderNavbar() {
    const navContainer = document.getElementById("app-navbar");
    if (!navContainer) return;

    const currentPage = (typeof PAGE_CONFIG !== "undefined" && PAGE_CONFIG.activeNav)
        ? PAGE_CONFIG.activeNav
        : decodeURIComponent(window.location.pathname.split("/").pop());

    const navItemsHTML = NAV_LINKS.map(link => {
        const isActive = currentPage.toLowerCase() === link.href.toLowerCase();
        const targetAttr = link.target ? `target="${link.target}"` : "";
        return `
            <li class="nav-item">
                <a class="nav-link ${isActive ? "active fw-bold text-white border-bottom border-info" : "text-info"}"
                   href="${link.href}" ${targetAttr}>${link.label}</a>
            </li>
        `;
    }).join("");

    const hasAIKey = Boolean(getAIConfig().apiKey);

    navContainer.innerHTML = `
        <nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
            <div class="container-fluid">
                <a class="navbar-brand fw-bold text-info" href="all.html">Stech</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                    aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        ${navItemsHTML}
                    </ul>
                    <form class="d-flex align-items-center search-wrapper position-relative flex-wrap gap-1" onsubmit="event.preventDefault(); handleSearch(true);">
                        <div class="position-relative flex-grow-1">
                            <input class="form-control pe-5" type="search" placeholder="Search or Ask AI... (/)"
                                aria-label="Search" id="myInput" autocomplete="off">
                            <button type="button" id="clearSearchBtn" class="btn-clear-search d-none"
                                title="Clear search" onclick="clearSearch()">&times;</button>
                        </div>
                        <button type="button" id="voiceBtn" class="btn btn-outline-light d-flex align-items-center justify-content-center"
                            title="Voice Search Assistant" onclick="toggleVoiceSearch()">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M3.5 6.5A.5.5 0 0 1 4 7v1a4 4 0 0 0 8 0V7a.5.5 0 0 1 1 0v1a5 5 0 0 1-4.5 4.975V15h3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1h3v-2.025A5 5 0 0 1 3 8V7a.5.5 0 0 1 .5-.5z"/>
                                <path d="M10 8a2 2 0 1 1-4 0V3a2 2 0 1 1 4 0v5zM8 0a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V3a3 3 0 0 0-3-3z"/>
                            </svg>
                        </button>
                        <button class="btn btn-outline-info" type="submit">Search</button>
                        <button type="button" id="aiSettingsBtn" class="btn ${hasAIKey ? "btn-info text-dark fw-bold" : "btn-outline-warning"}"
                            title="Configure Free AI Assistant" onclick="openAISettingsModal()">
                            &#129302; AI
                        </button>
                    </form>
                </div>
            </div>
        </nav>
        <div id="voice-status" class="voice-status-bar d-none"></div>
    `;

    // Inject AI Container above Accordion & Modal into body
    ensureAIComponents();

    const searchInput = document.getElementById("myInput");
    let debounceTimer;
    searchInput.addEventListener("input", () => {
        isVoiceSearchMode = false;
        hideVoiceStatus();
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => handleSearch(false), 180);
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "/" && document.activeElement !== searchInput && !document.querySelector(".modal.show")) {
            e.preventDefault();
            searchInput.focus();
        } else if (e.key === "Escape" && document.activeElement === searchInput) {
            clearSearch();
            searchInput.blur();
        }
    });
}

// Create AI Answer Box + Free API Settings Modal
function ensureAIComponents() {
    const mainEl = document.querySelector("main");
    if (mainEl && !document.getElementById("ai-answer-container")) {
        const aiDiv = document.createElement("div");
        aiDiv.id = "ai-answer-container";
        aiDiv.className = "d-none";
        const accordion = document.getElementById("accordionFlushExample");
        if (accordion) {
            mainEl.insertBefore(aiDiv, accordion);
        } else {
            mainEl.prepend(aiDiv);
        }
    }

    if (!document.getElementById("aiSettingsModal")) {
        const modalWrapper = document.createElement("div");
        modalWrapper.innerHTML = `
            <div class="modal fade" id="aiSettingsModal" tabindex="-1" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header bg-dark text-white">
                            <h5 class="modal-title">&#129302; Free Senior Full-Stack AI Setup</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <p class="small text-muted">
                                Get a <strong>100% Free API Key</strong> (no credit card required). Your key is saved only in your own browser's <code>localStorage</code>.
                            </p>
                            <div class="mb-3">
                                <label class="form-label fw-bold">Choose Free AI Provider:</label>
                                <select id="aiProviderSelect" class="form-select" onchange="updateProviderHelp()">
                                    <option value="groq">Groq (Llama 3.3 70B - Super Fast &amp; Free)</option>
                                    <option value="gemini">Google Gemini (Gemini 2.5 Flash - Free Tier)</option>
                                </select>
                                <small id="providerHelpText" class="text-primary d-block mt-1"></small>
                            </div>
                            <div class="mb-3">
                                <label class="form-label fw-bold">Paste Your Free API Key:</label>
                                <input type="password" id="aiApiKeyInput" class="form-control" placeholder="gsk_... or AIza...">
                            </div>
                            <div class="form-check mb-2">
                                <input class="form-check-input" type="checkbox" id="aiAutoFallbackCheck" checked>
                                <label class="form-check-label small" for="aiAutoFallbackCheck">
                                    Auto-ask AI when a question is not found in local notes
                                </label>
                            </div>
                        </div>
                        <div class="modal-footer justify-content-between">
                            <button type="button" class="btn btn-sm btn-outline-danger" onclick="clearAIConfig()">Remove Key</button>
                            <div>
                                <button type="button" class="btn btn-sm btn-secondary" data-bs-dismiss="modal">Close</button>
                                <button type="button" class="btn btn-sm btn-info fw-bold" onclick="saveAIConfig()">Save &amp; Enable AI</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modalWrapper);
    }
}

function getAIConfig() {
    return {
        provider: localStorage.getItem("stech_ai_provider") || "groq",
        apiKey: localStorage.getItem("stech_ai_key") || "",
        autoFallback: localStorage.getItem("stech_ai_auto") !== "false"
    };
}

function updateProviderHelp() {
    const provider = document.getElementById("aiProviderSelect")?.value;
    const help = document.getElementById("providerHelpText");
    if (!help) return;
    if (provider === "groq") {
        help.innerHTML = `Free key: <a href="https://console.groq.com/keys" target="_blank">console.groq.com/keys</a> (starts with <code>gsk_</code>)`;
    } else {
        help.innerHTML = `Free key: <a href="https://aistudio.google.com/apikey" target="_blank">aistudio.google.com/apikey</a> (starts with <code>AIza</code>)`;
    }
}

function openAISettingsModal() {
    ensureAIComponents();
    const cfg = getAIConfig();
    document.getElementById("aiProviderSelect").value = cfg.provider;
    document.getElementById("aiApiKeyInput").value = cfg.apiKey;
    document.getElementById("aiAutoFallbackCheck").checked = cfg.autoFallback;
    updateProviderHelp();
    bootstrap.Modal.getOrCreateInstance(document.getElementById("aiSettingsModal")).show();
}

function saveAIConfig() {
    const provider = document.getElementById("aiProviderSelect").value;
    const apiKey = document.getElementById("aiApiKeyInput").value.trim();
    const autoFallback = document.getElementById("aiAutoFallbackCheck").checked;

    localStorage.setItem("stech_ai_provider", provider);
    localStorage.setItem("stech_ai_key", apiKey);
    localStorage.setItem("stech_ai_auto", String(autoFallback));

    bootstrap.Modal.getOrCreateInstance(document.getElementById("aiSettingsModal")).hide();
    const aiBtn = document.getElementById("aiSettingsBtn");
    if (aiBtn) {
        aiBtn.className = `btn ${apiKey ? "btn-info text-dark fw-bold" : "btn-outline-warning"}`;
    }
    showVoiceStatus(apiKey ? "&#9989; Free AI Assistant enabled! Search or ask any question." : "API key cleared.", "success");
}

function clearAIConfig() {
    localStorage.removeItem("stech_ai_key");
    document.getElementById("aiApiKeyInput").value = "";
    const aiBtn = document.getElementById("aiSettingsBtn");
    if (aiBtn) aiBtn.className = "btn btn-outline-warning";
    bootstrap.Modal.getOrCreateInstance(document.getElementById("aiSettingsModal")).hide();
}

// Voice Status Banner Helpers
function showVoiceStatus(htmlMessage, type = "info") {
    const bar = document.getElementById("voice-status");
    if (!bar) return;
    bar.className = `voice-status-bar alert alert-${type} py-2 px-3 mb-0 rounded-0 d-flex justify-content-between align-items-center`;
    bar.innerHTML = `
        <span>${htmlMessage}</span>
        <button type="button" class="btn-close btn-sm" aria-label="Close" onclick="hideVoiceStatus()"></button>
    `;
}

function hideVoiceStatus() {
    const bar = document.getElementById("voice-status");
    if (bar) bar.classList.add("d-none");
}

// 2. Voice Search Assistant (Web Speech API)
function toggleVoiceSearch() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        showVoiceStatus(
            "<strong>Voice Search unsupported:</strong> Please open this page in Google Chrome, Microsoft Edge, or Safari (on localhost or HTTPS).",
            "warning"
        );
        return;
    }

    if (isListening && recognitionInstance) {
        recognitionInstance.stop();
        return;
    }

    const voiceBtn = document.getElementById("voiceBtn");
    const searchInput = document.getElementById("myInput");

    recognitionInstance = new SpeechRecognition();
    recognitionInstance.lang = "en-IN";
    recognitionInstance.interimResults = true;
    recognitionInstance.maxAlternatives = 1;

    recognitionInstance.onstart = () => {
        isListening = true;
        if (voiceBtn) voiceBtn.classList.add("listening");
        showVoiceStatus("&#127897;&#65039; <strong>Listening...</strong> Speak your question clearly!", "danger");
    };

    recognitionInstance.onresult = (event) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        transcript = transcript.trim();

        if (searchInput) searchInput.value = transcript;

        const isFinal = event.results[event.results.length - 1].isFinal;
        if (isFinal && transcript) {
            isVoiceSearchMode = true;
            if (currentCategory !== "All") {
                currentCategory = "All";
                renderHeader();
            }
            handleSearch(true);
            showVoiceStatus(`&#127897;&#65039; <strong>Heard:</strong> "${escapeHTML(transcript)}"`, "success");
        }
    };

    recognitionInstance.onerror = (event) => {
        let msg = "Voice recognition error: " + event.error;
        if (event.error === "not-allowed") {
            msg = "&#127908; Microphone permission denied. Please allow mic access (requires <strong>localhost</strong> or <strong>HTTPS</strong>).";
        } else if (event.error === "no-speech") {
            msg = "&#129323; No speech detected. Please click Mic and try again.";
        } else if (event.error === "network") {
            msg = "&#127760; Network error: Chrome Voice Search requires an active internet connection.";
        }
        showVoiceStatus(msg, "warning");
    };

    recognitionInstance.onend = () => {
        isListening = false;
        if (voiceBtn) voiceBtn.classList.remove("listening");
    };

    recognitionInstance.start();
}

// 3. Render Page Header + Filter Pills + Ask AI Button
function renderHeader() {
    const headerContainer = document.getElementById("app-header");
    if (!headerContainer || typeof PAGE_CONFIG === "undefined") return;

    const groups = ["All", ...new Set(QA_DATA.map(item => item.topic || item.category).filter(Boolean))];

    const pillsHTML = groups.length > 1
        ? groups.map(cat => {
            const count = cat === "All"
                ? QA_DATA.length
                : QA_DATA.filter(item => (item.topic || item.category) === cat).length;
            const safeCat = cat.replace(/'/g, "\\'");
            return `
                <button class="btn btn-sm category-pill ${cat === currentCategory ? "btn-info text-dark fw-bold" : "btn-outline-secondary"}"
                    onclick="filterByCategory('${safeCat}')">
                    ${cat} <span class="opacity-75 small">(${count})</span>
                </button>
            `;
        }).join("")
        : "";

    headerContainer.innerHTML = `
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
            <div>
                <h1 class="h4 mb-0 fw-bold text-dark">${PAGE_CONFIG.title}</h1>
                <small class="text-muted">${PAGE_CONFIG.subtitle || ""}</small>
            </div>
            <div class="d-flex flex-wrap align-items-center gap-2">
                <button id="askAiHeaderBtn" class="btn btn-sm btn-info fw-bold d-none" onclick="askAICurrentQuery()">
                    &#129302; Ask Senior AI
                </button>
                <span id="result-count" class="badge bg-dark fs-6"></span>
                <button id="toggleAllBtn" class="btn btn-sm btn-outline-dark" onclick="toggleAllAccordions()">
                    ${allExpanded ? "Collapse All" : "Expand All"}
                </button>
            </div>
        </div>
        ${pillsHTML ? `<div class="d-flex flex-wrap gap-2 mb-3">${pillsHTML}</div>` : ""}
    `;
}

// Helpers
function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeHTML(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function stripHTML(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
}

// Extract meaningful keywords + joined compound pairs
function extractSearchKeywords(rawQuery) {
    const clean = rawQuery.toLowerCase().replace(/[-_./]+/g, " ").replace(/[^\w\s+#]/g, " ").trim();
    const rawWords = clean.split(/\s+/).filter(Boolean);
    const meaningful = rawWords.filter(w => !STOP_WORDS.has(w) && w.length > 1);
    const keywords = meaningful.length > 0 ? meaningful : rawWords;

    const compoundPairs = [];
    for (let i = 0; i < keywords.length - 1; i++) {
        compoundPairs.push(keywords[i] + keywords[i + 1]);
    }

    return {
        phrase: clean,
        keywords: [...new Set(keywords)],
        compoundPairs: [...new Set(compoundPairs)]
    };
}

// High-precision Relevance Scorer
function computeRelevanceData(item, parsedQuery) {
    const qPlain = stripHTML(item.question).toLowerCase().replace(/[-_./]+/g, " ");
    const aPlain = stripHTML(item.answer).toLowerCase().replace(/[-_./]+/g, " ");
    const cPlain = (item.category || "").toLowerCase();
    const tPlain = (item.topic || "").toLowerCase();

    const qCompact = qPlain.replace(/[^a-z0-9]/g, "");
    const aCompact = aPlain.replace(/[^a-z0-9]/g, "");

    let score = 0;
    let matchedInQuestion = 0;
    let matchedTotal = 0;

    // 1. Full phrase match
    if (parsedQuery.phrase.length > 1) {
        if (qPlain.includes(parsedQuery.phrase)) score += 300;
        else if (aPlain.includes(parsedQuery.phrase)) score += 90;
    }

    // 2. Compound match ("use effect" -> "useeffect")
    let compoundMatched = false;
    parsedQuery.compoundPairs.forEach(pair => {
        if (pair.length >= 4) {
            if (qCompact.includes(pair)) {
                score += 180;
                compoundMatched = true;
            } else if (aCompact.includes(pair)) {
                score += 60;
                compoundMatched = true;
            }
        }
    });

    // 3. Keyword match
    parsedQuery.keywords.forEach(kw => {
        const kwRegex = new RegExp(`\\b${escapeRegex(kw)}\\b`, "i");
        let foundInQ = false;
        let foundAny = false;

        if (kwRegex.test(qPlain)) {
            score += 75;
            foundInQ = true;
            foundAny = true;
        } else if (qPlain.includes(kw)) {
            score += 45;
            foundInQ = true;
            foundAny = true;
        }

        if (kwRegex.test(cPlain) || kwRegex.test(tPlain)) {
            score += 25;
            foundAny = true;
        }

        if (kwRegex.test(aPlain)) {
            score += 14;
            foundAny = true;
        } else if (aPlain.includes(kw)) {
            score += 7;
            foundAny = true;
        }

        if (foundInQ) matchedInQuestion++;
        if (foundAny) matchedTotal++;
    });

    // Bonus if ALL keywords match in question
    if (parsedQuery.keywords.length > 1 && matchedInQuestion === parsedQuery.keywords.length) {
        score += 150;
    }

    // Conciseness tie-breaker
    if (score > 0 && qPlain.length < 130) {
        score += Math.max(0, 20 - Math.floor(qPlain.length / 8));
    }

    return { score, matchedTotal, matchedInQuestion, compoundMatched };
}

// Safely highlight matched keywords in text nodes only
function highlightText(htmlString, keywordsList) {
    if (!keywordsList || keywordsList.length === 0) return htmlString;

    const validKeywords = [...new Set(keywordsList.filter(k => k && k.length > 1))]
        .sort((a, b) => b.length - a.length);
    if (validKeywords.length === 0) return htmlString;

    const container = document.createElement("div");
    container.innerHTML = htmlString;

    const regex = new RegExp(`(${validKeywords.map(escapeRegex).join("|")})`, "gi");
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const parentTag = node.parentNode?.nodeName;
            if (parentTag === "SCRIPT" || parentTag === "STYLE" || parentTag === "TEXTAREA") {
                return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_ACCEPT;
        }
    });

    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
        if (regex.test(node.nodeValue)) {
            textNodes.push(node);
        }
        regex.lastIndex = 0;
    }

    textNodes.forEach((textNode) => {
        const frag = document.createDocumentFragment();
        const parts = textNode.nodeValue.split(regex);
        parts.forEach((part) => {
            if (part && validKeywords.some(k => k.toLowerCase() === part.toLowerCase())) {
                const mark = document.createElement("mark");
                mark.className = "search-highlight";
                mark.textContent = part;
                frag.appendChild(mark);
            } else if (part) {
                frag.appendChild(document.createTextNode(part));
            }
        });
        textNode.parentNode.replaceChild(frag, textNode);
    });

    return container.innerHTML;
}

// 4. Text-to-Speech (Read Answer Aloud)
function toggleSpeakText(plainText, btnEl) {
    if (!("speechSynthesis" in window)) {
        alert("Text-to-Speech is not supported in this browser.");
        return;
    }

    if (activeSpeakBtn === btnEl && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        btnEl.innerHTML = "&#128266; Listen";
        activeSpeakBtn = null;
        return;
    }

    window.speechSynthesis.cancel();
    if (activeSpeakBtn) activeSpeakBtn.innerHTML = "&#128266; Listen";

    const utterance = new SpeechSynthesisUtterance(plainText);
    utterance.lang = "en-IN";
    utterance.rate = 1.0;

    btnEl.innerHTML = "&#9209; Stop";
    activeSpeakBtn = btnEl;

    utterance.onend = () => {
        btnEl.innerHTML = "&#128266; Listen";
        if (activeSpeakBtn === btnEl) activeSpeakBtn = null;
    };

    window.speechSynthesis.speak(utterance);
}

function toggleSpeakAnswer(originalIndex, btnEl) {
    const item = QA_DATA[originalIndex - 1];
    if (!item) return;

    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = item.answer;
    tempDiv.querySelectorAll("pre").forEach(pre => pre.remove());
    const textToRead = stripHTML(item.question) + ". " + (tempDiv.textContent || "");
    toggleSpeakText(textToRead, btnEl);
}

function toggleSpeakAIAnswer(btnEl) {
    const bodyEl = document.querySelector("#ai-answer-container .ai-answer-body");
    if (!bodyEl) return;
    const tempDiv = bodyEl.cloneNode(true);
    tempDiv.querySelectorAll("pre").forEach(pre => pre.remove());
    toggleSpeakText(tempDiv.textContent || "", btnEl);
}

// 5. Render Accordion Items with Exact Tiered Matching
function renderAccordion() {
    const container = document.getElementById("accordionFlushExample");
    const noResults = document.getElementById("no-results");
    const countBadge = document.getElementById("result-count");
    const askAiBtn = document.getElementById("askAiHeaderBtn");
    if (!container || typeof QA_DATA === "undefined") return;

    const trimmedQuery = searchQuery.trim();
    const parsedQuery = trimmedQuery ? extractSearchKeywords(trimmedQuery) : null;

    if (askAiBtn) {
        askAiBtn.classList.toggle("d-none", trimmedQuery.length < 2);
    }

    let filteredData = QA_DATA.map((item, idx) => ({ ...item, originalIndex: idx + 1, score: 0, matchedTotal: 0 }))
        .filter(item => {
            const itemGroup = item.topic || item.category;
            return currentCategory === "All" || itemGroup === currentCategory;
        });

    if (parsedQuery) {
        const scored = filteredData
            .map(item => ({ ...item, ...computeRelevanceData(item, parsedQuery) }))
            .filter(item => item.score > 0);

        const totalKeywords = parsedQuery.keywords.length;
        if (totalKeywords > 1) {
            // Tier 1: Items matching ALL keywords or compound pair (high accuracy!)
            const strictMatches = scored.filter(item => item.matchedTotal === totalKeywords || item.compoundMatched);
            if (strictMatches.length > 0) {
                filteredData = strictMatches.sort((a, b) => b.score - a.score);
            } else {
                // Tier 2: Nearest match fallback sorted by most matched keywords then score
                filteredData = scored.sort((a, b) => (b.matchedTotal - a.matchedTotal) || (b.score - a.score));
            }
        } else {
            filteredData = scored.sort((a, b) => b.score - a.score);
        }
    }

    if (countBadge) {
        countBadge.textContent = `Showing ${filteredData.length} of ${QA_DATA.length} Q&As`;
    }

    if (filteredData.length === 0) {
        container.innerHTML = "";
        noResults.classList.remove("d-none");
        noResults.innerHTML = `
            <h5 class="text-muted">No exact match found in local notes for "${escapeHTML(trimmedQuery)}"</h5>
            <p class="text-secondary small">You can ask our Senior Full-Stack AI Assistant for a simple layman + experienced developer answer!</p>
            <div class="d-flex justify-content-center gap-2">
                <button class="btn btn-sm btn-info fw-bold" onclick="askAICurrentQuery()">&#129302; Ask Senior AI Now</button>
                <button class="btn btn-sm btn-outline-secondary" onclick="resetFilters()">Reset Search</button>
            </div>
        `;
        return;
    }

    noResults.classList.add("d-none");

    const highlightTerms = parsedQuery ? [...parsedQuery.keywords, parsedQuery.phrase] : [];

    container.innerHTML = filteredData.map((item, displayIdx) => {
        const collapseId = `flush-collapse-${item.originalIndex}`;
        const headingId = `flush-heading-${item.originalIndex}`;
        const highlightedQ = highlightText(item.question, highlightTerms);
        const highlightedA = highlightTerms.length > 0 ? highlightText(item.answer, highlightTerms) : item.answer;

        const isBestMatch = parsedQuery && displayIdx === 0;
        const bestMatchBadge = isBestMatch
            ? `<span class="badge bg-success me-2">Best Match</span>`
            : "";

        const categoryBadge = item.category
            ? `<span class="badge bg-info bg-opacity-10 text-info border border-info ms-auto me-3 d-none d-sm-inline-block" style="font-size: 0.72rem;">${item.category}</span>`
            : "";

        const shouldOpen = allExpanded || (isVoiceSearchMode && displayIdx === 0);

        return `
            <div class="accordion-item ${isBestMatch ? "best-match-item" : ""}">
                <h2 class="accordion-header" id="${headingId}">
                    <button class="accordion-button ${shouldOpen ? "" : "collapsed"}" type="button"
                        data-bs-toggle="collapse" data-bs-target="#${collapseId}"
                        aria-expanded="${shouldOpen}" aria-controls="${collapseId}">
                        <span class="me-2 fw-bold text-primary">${item.originalIndex}.</span>
                        ${bestMatchBadge}
                        <span class="me-2 flex-grow-1">${highlightedQ}</span>
                        ${categoryBadge}
                    </button>
                </h2>
                <div id="${collapseId}" class="accordion-collapse collapse ${shouldOpen ? "show" : ""}"
                    aria-labelledby="${headingId}" data-bs-parent="#accordionFlushExample">
                    <div class="accordion-body">
                        <div class="d-flex justify-content-end mb-2">
                            <button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2"
                                onclick="toggleSpeakAnswer(${item.originalIndex}, this)">
                                &#128266; Listen
                            </button>
                        </div>
                        ${highlightedA}
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

// 6. Free AI Assistant Integration (Groq / Google Gemini)
function formatMarkdownToHTML(mdText) {
    let html = escapeHTML(mdText);

    // Code blocks ```lang ... ```
    html = html.replace(/```[\w-]*\n([\s\S]*?)```/g, '<pre class="code-block"><code>$1</code></pre>');
    // Inline code `code`
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
    // Bold **text**
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Headings ### or ##
    html = html.replace(/^###\s+(.*)$/gm, "<h5>$1</h5>");
    html = html.replace(/^##\s+(.*)$/gm, "<h4>$1</h4>");
    // Bullet points
    html = html.replace(/^\s*[-*]\s+(.*)$/gm, "<li>$1</li>");
    html = html.replace(/(<li>.*<\/li>\n?)+/g, match => `<ul>${match}</ul>`);
    // Paragraphs / line breaks
    html = html.replace(/\n\n+/g, "<br><br>").replace(/\n/g, "<br>");

    return html;
}

function askAICurrentQuery() {
    const query = searchQuery.trim() || document.getElementById("myInput")?.value.trim();
    if (!query) return;
    askAI(query);
}

async function askAI(questionText) {
    ensureAIComponents();
    const aiContainer = document.getElementById("ai-answer-container");
    const cfg = getAIConfig();

    if (!cfg.apiKey) {
        openAISettingsModal();
        return;
    }

    lastAIQuestionAsked = questionText;
    aiContainer.classList.remove("d-none");
    aiContainer.innerHTML = `
        <div class="ai-answer-card">
            <div class="ai-answer-header d-flex justify-content-between align-items-center">
                <span>&#129302; Senior Full-Stack AI Assistant</span>
                <span class="badge bg-info text-dark">${cfg.provider.toUpperCase()}</span>
            </div>
            <div class="ai-answer-body text-center py-4">
                <div class="spinner-border text-info spinner-border-sm me-2" role="status"></div>
                <span>Thinking like a 6+ yrs Full-Stack Dev for: <strong>"${escapeHTML(questionText)}"</strong>...</span>
            </div>
        </div>
    `;

    try {
        let answerText = "";

        if (cfg.provider === "groq") {
            const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${cfg.apiKey}`
                },
                body: JSON.stringify({
                    model: "llama-3.3-70b-versatile",
                    messages: [
                        { role: "system", content: AI_SYSTEM_PROMPT },
                        { role: "user", content: questionText }
                    ],
                    temperature: 0.5,
                    max_tokens: 1200
                })
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error?.message || `Groq HTTP ${response.status}`);
            }
            const data = await response.json();
            answerText = data.choices?.[0]?.message?.content || "No response received.";
        } else {
            const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": cfg.apiKey
                },
                body: JSON.stringify({
                    systemInstruction: { parts: [{ text: AI_SYSTEM_PROMPT }] },
                    contents: [{ parts: [{ text: questionText }] }]
                })
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error?.message || `Gemini HTTP ${response.status}`);
            }
            const data = await response.json();
            answerText = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response received.";
        }

        aiContainer.innerHTML = `
            <div class="ai-answer-card">
                <div class="ai-answer-header d-flex flex-wrap justify-content-between align-items-center gap-2">
                    <div>
                        <span class="fw-bold">&#129302; AI Answer:</span>
                        <span class="text-info ms-1">"${escapeHTML(questionText)}"</span>
                    </div>
                    <div class="d-flex gap-2">
                        <button type="button" class="btn btn-sm btn-outline-light py-0 px-2" onclick="toggleSpeakAIAnswer(this)">
                            &#128266; Listen
                        </button>
                        <button type="button" class="btn-close btn-close-white" aria-label="Close" onclick="hideAIAnswer()"></button>
                    </div>
                </div>
                <div class="ai-answer-body">
                    ${formatMarkdownToHTML(answerText)}
                </div>
            </div>
        `;
    } catch (err) {
        aiContainer.innerHTML = `
            <div class="alert alert-danger d-flex justify-content-between align-items-center">
                <div>
                    <strong>AI Error:</strong> ${escapeHTML(err.message)}
                    <button class="btn btn-sm btn-outline-dark ms-2" onclick="openAISettingsModal()">Check API Key</button>
                </div>
                <button type="button" class="btn-close" onclick="hideAIAnswer()"></button>
            </div>
        `;
    }
}

function hideAIAnswer() {
    const aiContainer = document.getElementById("ai-answer-container");
    if (aiContainer) {
        aiContainer.classList.add("d-none");
        aiContainer.innerHTML = "";
    }
    lastAIQuestionAsked = "";
}

// 7. Search & Filter Handlers
function handleSearch(autoTriggerExtra = false) {
    const input = document.getElementById("myInput");
    const clearBtn = document.getElementById("clearSearchBtn");
    searchQuery = input ? input.value : "";

    if (clearBtn) {
        clearBtn.classList.toggle("d-none", searchQuery.length === 0);
    }

    if (!searchQuery.trim()) {
        hideAIAnswer();
    }

    renderAccordion();

    const firstCollapse = document.querySelector("#accordionFlushExample .accordion-collapse");
    if (autoTriggerExtra && searchQuery.trim()) {
        if (firstCollapse) {
            new bootstrap.Collapse(firstCollapse, { toggle: false }).show();
            firstCollapse.closest(".accordion-item")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        } else {
            // 0 local matches! If user saved a free key + autoFallback is ON, ask AI automatically!
            const cfg = getAIConfig();
            if (cfg.apiKey && cfg.autoFallback && lastAIQuestionAsked !== searchQuery.trim()) {
                askAI(searchQuery.trim());
            }
        }
    }
}

function clearSearch() {
    const input = document.getElementById("myInput");
    if (input) input.value = "";
    searchQuery = "";
    isVoiceSearchMode = false;
    hideVoiceStatus();
    hideAIAnswer();
    const clearBtn = document.getElementById("clearSearchBtn");
    if (clearBtn) clearBtn.classList.add("d-none");
    renderAccordion();
}

function filterByCategory(category) {
    currentCategory = category;
    renderHeader();
    renderAccordion();
}

function resetFilters() {
    currentCategory = "All";
    clearSearch();
    renderHeader();
    renderAccordion();
}

function toggleAllAccordions() {
    allExpanded = !allExpanded;
    const btn = document.getElementById("toggleAllBtn");
    if (btn) btn.textContent = allExpanded ? "Collapse All" : "Expand All";

    const collapses = document.querySelectorAll("#accordionFlushExample .accordion-collapse");
    collapses.forEach(el => {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(el, { toggle: false });
        allExpanded ? bsCollapse.show() : bsCollapse.hide();
    });
}

// 8. Scroll to Top Logic
window.addEventListener("scroll", () => {
    const mybutton = document.getElementById("myBtn");
    if (!mybutton) return;
    if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
});

function topFunction() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    renderHeader();
    renderAccordion();
});