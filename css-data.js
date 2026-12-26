var PAGE_CONFIG = {
    title: "CSS & CSS3 Interview Q&A",
    subtitle: "Box Model, Flexbox, Grid, Positioning, Selectors, Animations, SASS & CSS MCQs",
    activeNav: "css.html"
};

var QA_DATA = [
    {
        category: "Performance & Basics",
        question: "When does DOM reflow occur? How to link to an #id on index.html, CSS variables/:root & name/value attributes?",
        answer: `
            <p>Reflow is a process of a web browser for re-calculating the position/size of your DOM elements in order to display a page. Reflow occurs when:</p>
            <ul>
                <li>Insert, remove or update an element in the DOM.</li>
                <li>Modify content on the page, e.g. the text in an input box.</li>
                <li>Move or animate a DOM element.</li>
                <li>Take measurements of an element such as <code>offsetHeight</code> or <code>getComputedStyle</code>.</li>
                <li>Change a CSS style.</li>
            </ul>
            <p><strong>Link to target ID on another page:</strong></p>
<pre class="code-block"><code>&lt;a href="index.html#target"&gt;Book A Seat&lt;/a&gt;</code></pre>
            <h5 class="text-center bg-primary text-white py-2 rounded mt-3">What is name and value attribute in form and CSS variable/:root pseudo-class?</h5>
            <div class="edit_image"><img src="images/css/variable_name_value.png" class="img-fluid" alt="CSS variable and form attributes"></div>
            <p class="mt-2">
                <a href="https://speechnotes.co/dictate/" target="_blank">Convert voice/speech to text online</a> |
                <a href="https://www.myfonts.com/pages/whatthefont" target="_blank">Identify font style from image (WhatTheFont)</a>
            </p>
        `
    },
    {
        category: "Preprocessors",
        question: "What are Mixins in SASS/SCSS? Useful website resources for CSS & templates?",
        answer: `
            <p>
                Mixins is a feature of SASS which works like a function in JavaScript. It is used to avoid the repetition of code.
                We use <code>@mixin name(){ code }</code> and <code>@include name();</code>. Browsers cannot read <code>.scss</code> directly, so we compile it using VS Code's <strong>Live Sass Compiler</strong> extension.
            </p>
            <div class="edit_image"><img src="images/image 1.png" class="img-fluid" alt="SASS Mixin"></div>
            <div class="link mb-2">
                <a href="https://www.youtube.com/watch?v=U8j_rk_RuXA" target="_blank">Mixin Video 1</a> |
                <a href="https://www.youtube.com/watch?v=_XU9PaUuSyo" target="_blank">Mixin Video 2</a> |
                <a href="https://www.youtube.com/watch?v=v_17tyJw73A" target="_blank">Highlighter pen tool</a>
            </div>
            <ul>
                <li><a href="https://www.cssportal.com/" target="_blank">CSS Portal (All CSS Solutions)</a></li>
                <li><a href="https://codingartistweb.com/" target="_blank">Coding Artist Web</a></li>
                <li><a href="https://www.codingnepalweb.com/" target="_blank">CodingNepal Templates</a></li>
                <li><a href="https://imagekit.io/blog/lazy-loading-images-complete-guide/#what-is-image-lazy-loading" target="_blank">Lazy Loading Images Guide</a></li>
                <li><a href="https://www.fotor.com/" target="_blank">Fotor Background Remover</a></li>
            </ul>
        `
    },
    {
        category: "Performance & Basics",
        question: "How can you optimize a website to load faster? Define object-fit & VS Code shortcuts.",
        answer: `
            <ul>
                <li><strong>Use a CDN:</strong> Delivers static assets from the server closest to the user.</li>
                <li><strong>Use better hosting:</strong> VPS or Dedicated server instead of overloaded shared hosting.</li>
                <li><strong>Optimize image sizes:</strong> Compress images (ImageOptim, JPEGmini) and use responsive images.</li>
                <li><strong>Reduce plugins &amp; HTTP requests:</strong> Keep only essential plugins; minify &amp; bundle CSS/JS files.</li>
                <li><strong>Website Caching &amp; Gzip Compression:</strong> Cache pages (W3 Total Cache) and compress assets with Gzip.</li>
                <li><strong>Optimize Web Fonts:</strong> Use modern <code>WOFF2</code> format and only needed weights/character sets.</li>
                <li><strong>Fix 404 errors, reduce redirects &amp; optimize database.</strong></li>
            </ul>
            <p>
                <a href="https://www.youtube.com/watch?v=CdozKwcWkkw" target="_blank">Hostinger Support</a> |
                <a href="https://www.youtube.com/watch?v=SfHsm2hQEJ0" target="_blank">Upload website in Hostinger</a>
            </p>
            <h5 class="text-center text-danger text-capitalize">VS Code Shorthand / Shortcuts</h5>
            <div class="edit_image">
                <img src="images/css/vscode_shorcut (1).png" class="img-fluid mb-2" alt="VS Code shortcut 1">
                <img src="images/css/vscode_shorcut (2).png" class="img-fluid mb-2" alt="VS Code shortcut 2">
                <img src="images/css/vscode_shorcut (3).png" class="img-fluid mb-2" alt="VS Code shortcut 3">
                <img src="images/css/vscode_shorcut (4).png" class="img-fluid" alt="VS Code shortcut 4">
            </div>
            <p class="fw-bold mt-3">Object-Fit Audio Explanation:</p>
            <audio controls><source src="audio/Object_fit.mp3" type="audio/mpeg"></audio>
        `
    },
    {
        category: "Performance & Basics",
        question: "Difference between Reset CSS vs Normalize CSS? How to add Google Map & resize images?",
        answer: `
            <p>
                Different browsers apply their own default margins, paddings, and font sizes (called <strong>User Agent Stylesheet</strong>).
            </p>
            <ul>
                <li><strong>CSS Reset (e.g., <code>* { margin: 0; padding: 0; }</code>):</strong> Strips ALL default browser styling to zero so every browser starts from scratch.</li>
                <li><strong>Normalize.css:</strong> Modern alternative that preserves useful defaults while making styles consistent and fixing browser bugs across Chrome, Firefox, Safari, etc.</li>
            </ul>
            <p>
                <strong>Add Google Map:</strong> Google Maps &rarr; Search location &rarr; Share &rarr; Embed a map &rarr; Copy <code>&lt;iframe&gt;</code> &rarr; Set <code>width="100%"</code>.
                (<a href="https://www.youtube.com/watch?v=Wvq_HFYyq3g" target="_blank">Map Video</a> | <a href="https://www.youtube.com/watch?v=VuoKdIP_1Jo" target="_blank">Photopea Image Resize</a>)
            </p>
        `
    },
    {
        category: "Layout & Display",
        question: "What is the difference between inline, inline-block, and block? How to add a fixed WhatsApp icon?",
        answer: `
            <ul>
                <li><strong>Block Elements (<code>div, p, ul, li</code>):</strong> Always start on a new line and take 100% available width.</li>
                <li><strong>Inline Elements (<code>span, a, b, i, strong</code>):</strong> Stay on the same line; top/bottom margin, padding, width, and height do NOT apply properly.</li>
                <li><strong>Inline-Block Elements:</strong> Flow horizontally on the same line like inline, BUT accept width, height, margin, and padding like block elements.</li>
            </ul>
            <p class="fw-bold text-primary mt-2">Fixed WhatsApp Chat Icon:</p>
<pre class="code-block"><code>&lt;link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.10.0/css/all.min.css" rel="stylesheet"&gt;
&lt;a href="https://wa.me/918757960960" target="_blank" style="position:fixed; left:15px; bottom:15px; z-index:999;"&gt;
    &lt;i class="fab fa-whatsapp-square fa-2x"&gt;&lt;/i&gt;
&lt;/a&gt;</code></pre>
        `
    },
    {
        category: "Selectors",
        question: "What are Pseudo-elements and Pseudo-classes? (LVHA order)",
        answer: `
            <p><strong>Pseudo-elements (<code>::</code>):</strong> Style specific parts of an element or insert virtual content: <code>::after</code>, <code>::before</code>, <code>::placeholder</code>, <code>::first-line</code>, <code>::first-letter</code>, <code>::marker</code>, <code>::selection</code>.</p>
            <p><strong>Pseudo-classes (<code>:</code>):</strong> Target elements in a specific state: <code>:link</code>, <code>:visited</code>, <code>:hover</code>, <code>:active</code> (remember <strong>LoVeHAte — LVHA</strong> order), and <code>:focus</code>.</p>
        `
    },
    {
        category: "Performance & Basics",
        question: "What is CSS, Style Sheet, CSS Framework, and Rule-Set?",
        answer: `
            <p>
                <strong>CSS (Cascading Style Sheets)</strong> controls how HTML elements look on screen (developed by W3C, Dec 1996; current CSS3).
                Popular CSS frameworks: <strong>Bootstrap, Tailwind CSS, Bulma, Foundation, Skeleton</strong>.
            </p>
            <p><strong>Rule-Set:</strong> Consists of a <strong>Selector</strong> (which element to style) + a <strong>Declaration Block</strong> <code>{ property: value; }</code>.</p>
        `
    },
    {
        category: "Colors & Styling",
        question: "Difference between CSS and CSS3, CSS Color formats (RGB, RGBA, HEX, HSL, HSLA)?",
        answer: `
            <p>CSS3 introduced modules, Media Queries, Gradients, RGBA/HSLA transparency, animations, <code>box-sizing: border-box</code>, <code>box-shadow</code>, <code>border-radius</code>, Flexbox, Grid, <code>transform</code>, and <code>transition</code>.</p>
            <ul>
                <li><strong>RGB:</strong> <code>rgb(0, 255, 0)</code> (0–255 intensity for Red, Green, Blue).</li>
                <li><strong>RGBA:</strong> Adds Alpha opacity from <code>0.0</code> (transparent) to <code>1.0</code> (opaque).</li>
                <li><strong>HEX:</strong> <code>#ff0000</code> (Red), <code>#00ff00</code> (Green), <code>#0000ff</code> (Blue).</li>
                <li><strong>HSL / HSLA:</strong> <code>hsl(hue 0–360, saturation %, lightness %)</code>.</li>
            </ul>
            <p>
                <a href="https://cssgenerator.org/filter-css-generator.html" target="_blank">CSS Filter/Shadow Generator</a> |
                <a href="https://www.cssportal.com/css-flexbox-generator/" target="_blank">Flexbox Generator</a> |
                <a href="https://picwish.com/remove-background-logo" target="_blank">Transparent Logo Tool</a>
            </p>
        `
    },
    {
        category: "Selectors",
        question: "Difference and similarity between Class and ID?",
        answer: `
            <p><strong>ID (<code>#</code>):</strong> Must be unique — assigned to a single element. <strong>Class (<code>.</code>):</strong> Reusable — can be assigned to multiple elements, and one element can have multiple classes.</p>
            <p><strong>Similarity:</strong> Both are used in HTML to hook CSS styles or JS selectors onto elements.</p>
        `
    },
    {
        category: "Responsive & Media",
        question: "How do @media types in CSS work? Name the four types of @media properties & text move on scroll.",
        answer: `
            <p>The four media types are: <strong><code>all</code></strong>, <strong><code>print</code></strong>, <strong><code>screen</code></strong>, and <strong><code>speech</code></strong>.</p>
            <p>Example: <code>@media screen and (max-width: 900px) { .container { width: 50%; } }</code> (applies between 0 and 900px viewport width). Always include <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code> and place media queries after base styles.</p>
<pre class="code-block"><code>&lt;!-- Move text horizontally on scroll (jQuery) --&gt;
&lt;script&gt;
$(document).on('scroll', () =&gt; {
    $('h1').css("left", Math.max(1500 - 0.35 * window.scrollY, 40) + "px");
});
&lt;/script&gt;</code></pre>
        `
    },
    {
        category: "Box Model",
        question: "What is the Box Model in CSS? Which properties are part of it?",
        answer: `
            <p>Every HTML element is treated as a rectangular box consisting of 4 layers (inside-out): <strong>Content (width &amp; height)</strong>, <strong>Padding</strong>, <strong>Border</strong>, and <strong>Margin</strong>.</p>
            <div class="edit_image"><img src="images/image 2.png" class="img-fluid" alt="CSS Box Model"></div>
        `
    },
    {
        category: "Box Model",
        question: "How is border-box different from content-box? (box-sizing)",
        answer: `
            <ul>
                <li><strong><code>box-sizing: content-box</code> (default):</strong> Width/height applies ONLY to content. Adding padding and border <em>increases</em> the total rendered width (e.g., 200px + 20px padding + 10px border = 230px).</li>
                <li><strong><code>box-sizing: border-box</code>:</strong> Width/height INCLUDES content + padding + border. The total rendered width stays exactly 200px (padding/border shrink the inner content area). Margin is never included inside box width.</li>
            </ul>
            <div class="link"><a href="https://www.youtube.com/watch?v=MPSPaxu3eJA" target="_blank">Owl Carousel Tutorial</a></div>
        `
    },
    {
        category: "Performance & Basics",
        question: "What are the advantages and disadvantages of using CSS? How to fix HTTPS/SSL?",
        answer: `
            <p><strong>Advantages:</strong> Separates styling from HTML, responsive layouts (Media Queries), animations, 2D/3D transforms, fast development across multiple HTML pages from one CSS file.</p>
            <p><strong>Disadvantages:</strong> Browser compatibility / cross-browser differences (check with <code>@supports</code> or caniuse.com).</p>
            <p><strong>HTTPS / SSL in Hostinger:</strong> Security &rarr; SSL &rarr; Reinstall expired SSL certificate, and enable Force HTTPS Redirect.</p>
        `
    },
    {
        category: "Performance & Basics",
        question: "How to include CSS in a web page? (Inline, Internal, External & @import)",
        answer: `
            <ol>
                <li><strong>Inline CSS:</strong> Inside HTML tag via <code>style="..."</code> (limitation: cannot use pseudo-classes/pseudo-elements).</li>
                <li><strong>Internal / In-page CSS:</strong> Inside <code>&lt;head&gt;&lt;style&gt;...&lt;/style&gt;&lt;/head&gt;</code>.</li>
                <li><strong>External Stylesheet:</strong> <code>&lt;link rel="stylesheet" href="style.css"&gt;</code>.</li>
                <li><strong>@import Rule:</strong> Import one CSS file inside another: <code>@import "printstyle.css" print;</code></li>
            </ol>
        `
    },
    {
        category: "Units & Typography",
        question: "What are VH, VW, EM, REM, and % units in CSS?",
        answer: `
            <ul>
                <li><strong>Absolute Units:</strong> Fixed sizes like <code>px</code>, <code>pt</code>, <code>in</code>.</li>
                <li><strong><code>%</code>:</strong> Relative to the parent element's dimension/font-size.</li>
                <li><strong><code>em</code>:</strong> Relative to the font-size of the <strong>parent element</strong> (compounds when nested).</li>
                <li><strong><code>rem</code> (Root em):</strong> Relative to the <strong>root <code>&lt;html&gt;</code> element</strong> font-size (default 16px; setting <code>html { font-size: 10px; }</code> makes <code>1rem = 10px</code>).</li>
                <li><strong><code>vw</code> / <code>vh</code>:</strong> 1% of viewport width / viewport height (<code>100vh</code> = full screen height). <code>vmin</code> / <code>vmax</code> use the smaller/larger viewport side.</li>
            </ul>
        `
    },
    {
        category: "Responsive & Media",
        question: "Does margin-top or margin-bottom affect inline elements? How to unminify JS/CSS in Chrome?",
        answer: `
            <p><strong>No</strong>, <code>margin-top</code> and <code>margin-bottom</code> do NOT affect pure inline elements (like <code>&lt;span&gt;</code> or <code>&lt;a&gt;</code>). Use <code>display: inline-block</code> or <code>block</code> for vertical margins.</p>
            <p><strong>Unminify in Chrome:</strong> Open DevTools &rarr; Sources &rarr; Select <code>.min.js</code>/<code>.min.css</code> &rarr; Click the Pretty-Print <code>{ }</code> icon at the bottom left.</p>
        `
    },
    {
        category: "Units & Typography",
        question: "What property changes the font face? Define Font-Awesome, @font-face & Google Fonts.",
        answer: `
            <p>Use <code>font-family</code> (with fallback fonts, e.g. <code>font-family: Arial, Helvetica, sans-serif;</code>).</p>
            <p>Use <strong>Font Awesome</strong> (<a href="https://fontawesome.com/download" target="_blank">fontawesome.com</a>), <strong>@font-face</strong> (<a href="https://www.fontsquirrel.com/tools/webfont-generator" target="_blank">Webfont Generator</a>), or <strong>Google Fonts</strong> (<a href="https://fonts.google.com/" target="_blank">fonts.google.com</a>).</p>
            <div class="edit_image"><img src="images/image 3.png" class="img-fluid" alt="Font family"></div>
            <div class="edit_image"><img src="images/i.png" class="img-fluid" alt="@font-face"></div>
            <div class="edit_image"><img src="images/image 4.png" class="img-fluid" alt="Google Fonts"></div>
        `
    },
    {
        category: "Colors & Styling",
        question: "How is opacity specified in CSS3? Explain CSS filter and backdrop-filter values.",
        answer: `
            <p><code>opacity</code> accepts values from <code>0</code> (fully transparent) to <code>1</code> (fully opaque, e.g. <code>opacity: 0.6</code>). <code>filter</code> applies effects to an element/image, while <code>backdrop-filter</code> applies effects to the area behind a translucent element:</p>
            <ul>
                <li><code>blur(4px)</code>, <code>brightness(120%)</code>, <code>contrast(150%)</code>, <code>drop-shadow(...)</code></li>
                <li><code>grayscale(100%)</code> (black &amp; white), <code>hue-rotate(90deg)</code>, <code>invert(100%)</code>, <code>opacity(0.5)</code></li>
            </ul>
        `
    },
    {
        category: "Layout & Display",
        question: "Define position and differentiate between static, relative, absolute, fixed, and sticky in CSS.",
        answer: `
            <ul>
                <li><strong><code>static</code> (default):</strong> Normal document flow; <code>top/left/right/bottom</code> have no effect.</li>
                <li><strong><code>relative</code>:</strong> Positioned relative to its own normal position (and acts as anchor for <code>absolute</code> children).</li>
                <li><strong><code>absolute</code>:</strong> Removed from normal flow; positioned relative to the nearest positioned (<code>relative/absolute/fixed</code>) ancestor, or the viewport if none exists.</li>
                <li><strong><code>fixed</code>:</strong> Stays fixed relative to the browser viewport even when scrolling.</li>
                <li><strong><code>sticky</code>:</strong> Scrolls normally until reaching a threshold (e.g. <code>top: 50px</code>), then sticks in place.</li>
            </ul>
            <div class="edit_image"><img src="images/image 5.png" class="img-fluid" alt="CSS position"></div>
        `
    },
    {
        category: "Layout & Display",
        question: "How to center align a div inside another div?",
        answer: `
            <p><strong>1. Flexbox:</strong> <code>.parent { display: flex; justify-content: center; align-items: center; }</code></p>
            <p><strong>2. Grid:</strong> <code>.parent { display: grid; place-items: center; }</code></p>
            <p><strong>3. Position + Transform:</strong> <code>.child { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }</code></p>
            <div class="edit_image"><img src="images/center.png" class="img-fluid" alt="Center div"></div>
        `
    },
    {
        category: "Layout & Display",
        question: "What are the properties of CSS Grid? (2D Layout)",
        answer: `
            <p>CSS Grid Layout is a powerful <strong>2-dimensional</strong> system handling both rows and columns simultaneously.</p>
            <div class="edit_image"><img src="images/grid1.png" class="img-fluid" alt="Grid 1"></div>
            <div class="edit_image"><img src="images/grid2.png" class="img-fluid" alt="Grid 2"></div>
            <div class="edit_image"><img src="images/grid3.png" class="img-fluid" alt="Grid 3"></div>
            <div class="edit_image"><img src="images/grid4.png" class="img-fluid" alt="Grid 4"></div>
        `
    },
    {
        category: "Layout & Display",
        question: "What are the properties of Flexbox (1D Layout)? How to add smooth scrolling?",
        answer: `
            <p>Flexbox is a <strong>1-dimensional</strong> layout system (either row or column) ideal for components and alignment.</p>
            <div class="edit_image"><img src="images/flex1.png" class="img-fluid" alt="Flexbox properties"></div>
            <p><strong>Smooth scrolling on anchor links:</strong> <code>html { scroll-behavior: smooth; }</code></p>
        `
    },
    {
        category: "Layout & Display",
        question: "What are the different ways to hide an element using CSS?",
        answer: `
            <ul>
                <li><code>display: none;</code> — Removes element visually AND from layout/DOM flow (not read by screen readers).</li>
                <li><code>visibility: hidden;</code> — Hides visually, but keeps its empty space in layout (still occupies space).</li>
                <li><code>position: absolute; top: -9999px;</code> — Moves element off-screen while keeping it accessible to screen readers.</li>
                <li><code>opacity: 0;</code> — Makes element invisible, keeps space, and still captures pointer clicks unless <code>pointer-events: none;</code> is added.</li>
            </ul>
        `
    },
    {
        category: "Selectors",
        question: "What are the different selectors in CSS? (Simple, Combinators, Attribute, Pseudo)",
        answer: `
            <div class="edit_image"><img src="images/selector1.png" class="img-fluid" alt="Selectors 1"></div>
            <div class="edit_image"><img src="images/selector 2.png" class="img-fluid" alt="Selectors 2"></div>
            <div class="edit_image"><img src="images/pseudo class 1.png" class="img-fluid" alt="Pseudo class 1"></div>
            <div class="edit_image"><img src="images/pseudo class 2.png" class="img-fluid" alt="Pseudo class 2"></div>
            <div class="edit_image"><img src="images/pseudo class 3.png" class="img-fluid" alt="Pseudo class 3"></div>
            <div class="edit_image"><img src="images/pseudo element.png" class="img-fluid" alt="Pseudo element"></div>
        `
    },
    {
        category: "Performance & Basics",
        question: "Explain initial, inherit, unset, and revert in CSS.",
        answer: `
            <ul>
                <li><strong><code>initial</code>:</strong> Resets the property to CSS's specification default value (e.g., <code>display</code> defaults to <code>inline</code>!).</li>
                <li><strong><code>inherit</code>:</strong> Forces the element to take its parent's computed value.</li>
                <li><strong><code>unset</code>:</strong> Acts like <code>inherit</code> for inheritable properties (like <code>color</code>) and <code>initial</code> for non-inheritable ones (like <code>display</code>).</li>
                <li><strong><code>revert</code>:</strong> Reverts to the browser's User Agent Stylesheet default (so <code>div { display: revert; }</code> becomes <code>block</code>).</li>
            </ul>
            <div class="link"><a href="https://www.youtube.com/watch?v=N8tFrMZp_wA" target="_blank">YouTube Explanation</a></div>
        `
    },
    {
        category: "Layout & Display",
        question: "How does calc() work in CSS? Why do we use clear along with float?",
        answer: `
            <p><strong><code>calc()</code>:</strong> Performs mathematical operations mixing different units, e.g. <code>width: calc(100% - 50px);</code>.</p>
            <p><strong><code>float</code> &amp; <code>clear</code>:</strong> <code>float: left/right</code> aligns elements horizontally (allowing text to wrap). <code>clear: left/right/both</code> prevents subsequent elements from moving up next to floated elements.</p>
        `
    },
    {
        category: "Responsive & Media",
        question: "How will you fix browser-specific styling issues? (Cross-Browser Testing) & @supports",
        answer: `
            <ul>
                <li>Always declare <code>&lt;!DOCTYPE html&gt;</code> at the top.</li>
                <li>Use <strong>CSS Reset / Normalize.css</strong> and Autoprefixer vendor prefixes (<code>-webkit-</code>, <code>-moz-</code>).</li>
                <li>Validate HTML (<a href="https://validator.w3.org/" target="_blank">W3C Validator</a>) and CSS (<a href="https://jigsaw.w3.org/css-validator/" target="_blank">Jigsaw</a>), check support on <a href="https://caniuse.com/" target="_blank">caniuse.com</a>.</li>
                <li>Use <code>@supports (display: grid) { ... }</code> for feature detection in CSS.</li>
                <li>Test on real devices / BrowserStack. Fix accidental horizontal scroll with <code>overflow-x: hidden;</code>.</li>
            </ul>
        `
    },
    {
        category: "Responsive & Media",
        question: "What is Progressive Rendering, Client-Side Rendering (CSR) vs Server-Side Rendering (SSR), and overflow: hidden?",
        answer: `
            <p>
                <strong>Progressive Rendering:</strong> Rendering high-priority above-the-fold content first and deferring lower-priority content (using Lazy Loading images &amp; Critical CSS) to improve perceived speed and UX.
            </p>
            <p><strong><code>overflow: hidden/scroll/auto</code>:</strong> Controls content that overflows a fixed-height container.</p>
            <div class="edit_image"><img src="images/overflow.png" class="img-fluid" alt="CSS overflow"></div>
        `
    },
    {
        category: "Performance & Basics",
        question: "What are CSS Custom Properties (Variables) & :root pseudo-class? How do CSS Counters work?",
        answer: `
            <p><code>:root</code> targets the highest-level parent (<code>&lt;html&gt;</code>) to declare global CSS variables (<code>--main-color: red;</code>) accessed via <code>var(--main-color)</code>.</p>
            <div class="edit_image"><img src="images/variable.png" class="img-fluid" alt="CSS Variables"></div>
            <p class="mt-2"><strong>CSS Counters:</strong> Automatically number sections using <code>counter-reset</code>, <code>counter-increment</code>, and <code>content: counter(name);</code>.</p>
        `
    },
    {
        category: "Animations",
        question: "Define CSS Animation, @keyframes, Tweening, animation-play-state & AOS library.",
        answer: `
            <p>
                Animations move/change elements automatically using <code>@keyframes</code> (from <code>0%</code> to <code>100%</code>).
                <strong>Tweening:</strong> The intermediate frames generated between start and end keyframes.
                Pause/resume animation on hover using <code>animation-play-state: paused / running;</code>.
            </p>
            <ul>
                <li><strong>Properties:</strong> <code>animation-name</code>, <code>animation-duration</code>, <code>animation-timing-function</code> (ease, linear, ease-in, ease-out, steps), <code>animation-delay</code>, <code>animation-iteration-count</code>, <code>animation-direction</code> (normal, reverse, alternate), <code>animation-fill-mode</code> (forwards, backwards).</li>
            </ul>
            <div class="edit_image"><img src="images/nav/aos.png" class="img-fluid" alt="AOS Animation"></div>
            <div class="link">
                <a href="https://michalsnik.github.io/aos/" target="_blank">AOS Library</a> |
                <a href="https://www.youtube.com/watch?v=0kmFlBJIUkQ" target="_blank">AOS Video</a> |
                <a href="https://www.youtube.com/watch?v=fwYEzMfBFUo" target="_blank">Pause animation on hover</a>
            </div>
        `
    },
    {
        category: "Animations",
        question: "Define CSS Transition and 2D/3D Transform (perspective, backface-visibility, preserve-3d).",
        answer: `
            <ul>
                <li><strong>Transition:</strong> Smoothly animates property changes on hover/state change: <code>transition: all 0.3s ease;</code></li>
                <li><strong>2D Transform:</strong> <code>rotate(30deg)</code>, <code>translate(x, y)</code>, <code>scale(2)</code>, <code>skewX(20deg)</code>, <code>transform-origin</code>.</li>
                <li><strong>3D Transform:</strong> <code>rotateX/Y/Z</code>, <code>translateZ</code>, <code>perspective(800px)</code> on parent, <code>transform-style: preserve-3d</code>, and <code>backface-visibility: hidden</code> (great for 3D flip cards!).</li>
            </ul>
            <div class="edit_image"><img src="images/css/form_pseudo_class.png" class="img-fluid" alt="CSS form"></div>
            <audio controls class="mt-2"><source src="audio/form_audio.mpeg" type="audio/mpeg"></audio>
        `
    },
    {
        category: "Performance & Basics",
        question: "Define CSS Image Sprites and how to create Equal Height Columns.",
        answer: `
            <p>
                <strong>CSS Sprites:</strong> Combining multiple small icons/images into a single image sheet and showing individual parts via <code>background-position</code>. Reduces total HTTP requests! (Limitation: works only with <code>background-image</code>, not <code>&lt;img&gt;</code>).
            </p>
            <div class="edit_image"><img src="images/sprite.png" class="img-fluid" alt="CSS Sprites"></div>
            <p><strong>Equal Height Columns:</strong> Easiest modern way is Flexbox (default <code>align-items: stretch</code>) or CSS Table (<code>display: table</code> + <code>display: table-cell</code>).</p>
        `
    },
    {
        category: "Preprocessors",
        question: "What is a CSS Preprocessor? (SASS/SCSS, LESS, Stylus)",
        answer: `
            <p>A CSS Preprocessor extends CSS with variables, nesting, functions, mixins, loops, and inheritance, then compiles into standard CSS.</p>
            <div class="edit_image"><img src="images/preprocessor1.png" class="img-fluid" alt="Preprocessor 1"></div>
            <div class="edit_image"><img src="images/preprocessor2.png" class="img-fluid" alt="Preprocessor 2"></div>
            <div class="edit_image"><img src="images/preprocessor3.png" class="img-fluid" alt="Preprocessor 3"></div>
        `
    },
    {
        category: "Selectors",
        question: "What is Specificity? How to calculate CSS Specificity and Cascading priority?",
        answer: `
            <p>Specificity decides which CSS rule wins when multiple rules target the same element:</p>
            <ul>
                <li><code>!important</code> (Highest) &rarr; Inline Style (1000) &rarr; ID <code>#id</code> (100) &rarr; Class/Attribute/Pseudo-class <code>.cls</code> (10) &rarr; Element/Pseudo-element <code>p</code> (1) &rarr; Universal <code>*</code> (0).</li>
            </ul>
            <div class="edit_image"><img src="images/specificity.png" class="img-fluid" alt="CSS Specificity"></div>
        `
    },
    {
        category: "Colors & Styling",
        question: "Define all Background properties & vertical website image scroll on hover.",
        answer: `
            <p>Shorthand: <code>background: color url(...) repeat position / size;</code> (<code>background-size: cover / contain</code>, <code>background-attachment: fixed / scroll</code>).</p>
<pre class="code-block"><code>.box {
    width: 580px;
    height: 500px;
    background: url(image/image.png);
    background-size: cover;
    background-position: top;
    transition: ease-in-out 8s;
}
.box:hover {
    background-position: bottom;
}</code></pre>
        `
    },
    {
        category: "Performance & Basics",
        question: "What is a Favicon, why do we use it, and how does it load for different screen sizes?",
        answer: `
            <p>A <strong>favicon</strong> (favorite icon) appears in browser tabs, bookmarks, and mobile home screens. Generate all sizes at <a href="https://realfavicongenerator.net/" target="_blank">realfavicongenerator.net</a> and add to <code>&lt;head&gt;</code>:</p>
<pre class="code-block"><code>&lt;link rel="apple-touch-icon" sizes="180x180" href="img/apple-touch-icon.png"&gt;
&lt;link rel="icon" type="image/png" sizes="32x32" href="img/favicon-32x32.png"&gt;
&lt;link rel="icon" type="image/png" sizes="16x16" href="img/favicon-16x16.png"&gt;
&lt;link rel="manifest" href="img/site.webmanifest"&gt;
&lt;link rel="shortcut icon" href="img/favicon.ico"&gt;</code></pre>
            <div class="edit_image"><img src="images/css/header.png" class="img-fluid" alt="Favicon Example"></div>
        `
    },
    {
        category: "Selectors",
        question: "How to create an active link in HTML, CSS and JS?",
        answer: `
            <div class="edit_image"><img src="images/css/activelink_image.png" class="img-fluid" alt="Active link"></div>
        `
    },

    // ====== ADDED FROM PDF (PAGES 31-109) ======

    {
        category: "Colors & Styling",
        question: "Define Gradients in CSS3 (Linear Gradient, Repeating Linear Gradient & Radial Gradient).",
        answer: `
            <p>Gradients allow smooth transitions between two or more colors (introduced in CSS3):</p>
<pre class="code-block"><code>/* Linear Gradient (default: top to bottom) */
background: linear-gradient(to left, red, orange);

/* Repeating Linear Gradient */
background: repeating-linear-gradient(red, orange 10%, pink 20%);

/* Radial Gradient (ellipse by default, or circle) */
background: radial-gradient(circle, red 15%, orange 40%, pink 80%);</code></pre>
        `
    },
    {
        category: "Selectors",
        question: "How is :nth-child() different from :nth-of-type()? And how do browsers match CSS selectors?",
        answer: `
            <ul>
                <li><strong><code>:nth-child(4)</code>:</strong> Selects the 4th child element inside the parent <strong>regardless of tag type</strong> (if the 4th child isn't the specified tag, nothing matches).</li>
                <li><strong><code>p:nth-of-type(even)</code>:</strong> Counts ONLY siblings of the <strong>same tag type</strong> (<code>&lt;p&gt;</code>) and selects the even ones, ignoring <code>&lt;div&gt;</code>s in between.</li>
                <li><strong>Browser Matching Order:</strong> Browsers match CSS selectors from <strong>right to left</strong> (e.g., in <code>p span</code>, it finds all <code>span</code> elements first, then checks if they have a <code>p</code> ancestor).</li>
            </ul>
        `
    },
    {
        category: "MCQs (From PDF)",
        question: "CSS Interview MCQs Quick Revision (15 Questions from PDF)",
        answer: `
            <ol>
                <li>Hide element but maintain its space? &rarr; <strong><code>visibility: hidden</code></strong></li>
                <li>Selector targeting every element? &rarr; <strong>Universal selector (<code>*</code>)</strong></li>
                <li>CSS property that does NOT influence box model? &rarr; <strong><code>outline</code></strong></li>
                <li>Select <code>&lt;a&gt;</code> whose href starts with "https"? &rarr; <strong><code>a[href^="https"]</code></strong></li>
                <li>Select <code>&lt;a&gt;</code> whose href ends with "js"? &rarr; <strong><code>a[href$="js"]</code></strong></li>
                <li>Capitalize / uppercase / lowercase text? &rarr; <strong><code>text-transform</code></strong></li>
                <li>Select all <code>&lt;p&gt;</code> inside a <code>&lt;div&gt;</code>? &rarr; <strong><code>div p</code></strong></li>
                <li>Distance between adjacent table cell borders? &rarr; <strong><code>border-spacing</code></strong></li>
                <li>Vertical space between lines of text? &rarr; <strong><code>line-height</code></strong></li>
                <li>Blend mode of background layers? &rarr; <strong><code>background-blend-mode</code></strong></li>
                <li>Line over text? &rarr; <strong><code>text-decoration: overline</code></strong></li>
            </ol>
        `
    }
];