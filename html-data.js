var PAGE_CONFIG = {
    title: "HTML & HTML5 Interview Q&A",
    subtitle: "Tags, Elements, Forms, Semantic HTML, Image Map, Canvas, SVG, Multimedia & Validation",
    activeNav: "html.html"
};

var QA_DATA = [
    {
        category: "Basics",
        question: "What is HTML? What is a TAG? (Paired vs Unpaired / Container vs Empty Tags)",
        answer: `
            <p>
                <strong>HTML (HyperText Markup Language)</strong> is used for creating web pages and describes the structure of a web page using a series of elements. Browsers read HTML documents and display them.
            </p>
            <p>
                <strong>HTML Tag:</strong> A character or word placed between <code>&lt;</code> and <code>&gt;</code> (e.g., <code>&lt;p&gt;</code>).
                The combination of opening tag, content, and closing tag (<code>&lt;p&gt;Hello, everyone.&lt;/p&gt;</code>) is called an <strong>HTML Element</strong>.
            </p>
            <ul>
                <li><strong>Paired / Container Tags:</strong> Have both opening and closing tags (<code>&lt;p&gt;...&lt;/p&gt;</code>, <code>&lt;h1&gt;...&lt;/h1&gt;</code>, <code>&lt;a&gt;...&lt;/a&gt;</code>, <code>&lt;ul&gt;...&lt;/ul&gt;</code>).</li>
                <li><strong>Unpaired / Empty Tags:</strong> Do not have closing tags or inner content (<code>&lt;br&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;img&gt;</code>, <code>&lt;input&gt;</code>, <code>&lt;meta&gt;</code>).</li>
            </ul>
        `
    },
    {
        category: "Basics",
        question: "What are HTML Attributes? Explain Image Tag (<code>&lt;img&gt;</code>) and Anchor Tag (<code>&lt;a&gt;</code>).",
        answer: `
            <p><strong>Attributes</strong> provide additional information about HTML elements, always placed in the start tag as <code>name="value"</code> pairs (e.g., <code>lang="en"</code>, <code>title</code>, <code>style</code>).</p>
            <p><strong>Image Tag:</strong> <code>&lt;img src="photo.jpg" width="100" height="200" alt="description"&gt;</code> (<code>alt</code> displays fallback text if the image fails to load and helps SEO/screen readers).</p>
            <p><strong>Anchor Tag (Hyperlink):</strong> <code>&lt;a href="https://google.com" target="_blank"&gt;Visit&lt;/a&gt;</code></p>
            <ul>
                <li><code>target="_self"</code> — Opens in the same tab (default).</li>
                <li><code>target="_blank"</code> — Opens in a new window or tab.</li>
                <li><code>target="_top"</code> — Opens in the full body of the window.</li>
                <li><strong>Bookmark link:</strong> <code>&lt;a href="#home"&gt;GO TO HOME&lt;/a&gt;</code></li>
                <li><strong>Can hyperlink apply to images too?</strong> Yes! Put <code>&lt;img&gt;</code> inside <code>&lt;a href="..."&gt;...&lt;/a&gt;</code>.</li>
                <li><strong>Link Colors:</strong> Unvisited = blue, Visited = purple, Active = red.</li>
            </ul>
        `
    },
    {
        category: "Tags & Lists",
        question: "Explain List Tags (<code>&lt;ol&gt;</code>, <code>&lt;ul&gt;</code>, <code>&lt;dl&gt;</code>), <code>&lt;span&gt;</code> Tag, and Text Formatting Tags (Logical vs Physical).",
        answer: `
            <ul>
                <li><strong>Unordered List (<code>&lt;ul&gt;</code>):</strong> <code>type="disc / square / none"</code></li>
                <li><strong>Ordered List (<code>&lt;ol&gt;</code>):</strong> <code>type="1 / a / A / i / I"</code></li>
                <li><strong>Description List (<code>&lt;dl&gt;</code>):</strong> Uses <code>&lt;dt&gt;</code> and <code>&lt;dd&gt;</code>.</li>
                <li><strong><code>&lt;span&gt;</code> Tag:</strong> Inline wrapper used to color, highlight, or style a specific word inside text.</li>
            </ul>
            <p><strong>Physical vs Logical Tags:</strong></p>
            <ul>
                <li><strong>Physical tags</strong> only change visual appearance: <code>&lt;b&gt;</code> (bold), <code>&lt;i&gt;</code> (italic), <code>&lt;small&gt;</code>, <code>&lt;sub&gt;</code>, <code>&lt;sup&gt;</code>.</li>
                <li><strong>Logical / Semantic tags</strong> add meaning for SEO &amp; screen readers: <code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code>, <code>&lt;mark&gt;</code>, <code>&lt;del&gt;</code>, <code>&lt;ins&gt;</code>.</li>
            </ul>
        `
    },
    {
        category: "Tags & Lists",
        question: "What are HTML Entities? Explain Table Tag (<code>&lt;table&gt;</code>, <code>colspan</code>, <code>rowspan</code>).",
        answer: `
            <p><strong>HTML Entities</strong> replace reserved characters or special symbols not on keyboards: <code>&amp;lt;</code> (&lt;), <code>&amp;gt;</code> (&gt;), <code>&amp;copy;</code> (&copy;), <code>&amp;reg;</code> (&reg;), <code>&amp;#8377;</code> (&#8377;).</p>
<pre class="code-block"><code>&lt;table border="1"&gt;
    &lt;thead&gt;
        &lt;tr&gt;
            &lt;th&gt;Name&lt;/th&gt;
            &lt;th colspan="2"&gt;Details&lt;/th&gt; &lt;!-- Merges 2 columns --&gt;
        &lt;/tr&gt;
    &lt;/thead&gt;
    &lt;tbody&gt;
        &lt;tr&gt;
            &lt;td rowspan="2"&gt;Sarfraz&lt;/td&gt; &lt;!-- Merges 2 rows --&gt;
            &lt;td&gt;BCA&lt;/td&gt;
            &lt;td&gt;India&lt;/td&gt;
        &lt;/tr&gt;
    &lt;/tbody&gt;
&lt;/table&gt;</code></pre>
        `
    },
    {
        category: "Basics",
        question: "Explain <code>&lt;head&gt;</code>, <code>&lt;body&gt;</code>, and <code>&lt;meta&gt;</code> tags in HTML.",
        answer: `
            <p><code>&lt;head&gt;</code> holds metadata, <code>&lt;title&gt;</code>, styles, links, and scripts (not displayed on page). <code>&lt;body&gt;</code> holds all visible content.</p>
<pre class="code-block"><code>&lt;meta charset="UTF-8"&gt;
&lt;meta name="description" content="Free Web Tutorials"&gt;
&lt;meta name="keywords" content="HTML, CSS, JavaScript"&gt;
&lt;meta name="author" content="Sarfraz"&gt;
&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
&lt;meta http-equiv="refresh" content="5; url=https://www.google.com"&gt;</code></pre>
        `
    },
    {
        category: "Tags & Lists",
        question: "Which tags separate sections of text (<code>&lt;p&gt;</code>, <code>&lt;br&gt;</code>, <code>&lt;blockquote&gt;</code>)? What are HTML Comments?",
        answer: `
            <ul>
                <li><code>&lt;p&gt;</code> — Defines a paragraph.</li>
                <li><code>&lt;br&gt;</code> — Inserts a single line break.</li>
                <li><code>&lt;blockquote cite="https://..."&gt;</code> — Quotes a section from another source URL.</li>
                <li><strong>HTML Comments:</strong> <code>&lt;!-- This is a comment --&gt;</code> (ignored by browser, helps developers leave notes).</li>
            </ul>
        `
    },
    {
        category: "HTML5 & Semantic",
        question: "What is HTML5 &amp; Semantic HTML? How were tags migrated from HTML4 to HTML5?",
        answer: `
            <p><strong>HTML5</strong> (released 2014) introduced <code>&lt;!DOCTYPE html&gt;</code> and <strong>Semantic Elements</strong> that clearly describe their meaning to both browsers/screen readers and developers (unlike non-semantic <code>&lt;div&gt;</code> and <code>&lt;span&gt;</code>).</p>
            <table class="table table-bordered table-sm">
                <thead class="table-dark"><tr><th>HTML 4</th><th>HTML 5 Semantic Tag</th></tr></thead>
                <tbody>
                    <tr><td><code>&lt;div id="header"&gt;</code></td><td><code>&lt;header&gt;</code></td></tr>
                    <tr><td><code>&lt;div id="menu"&gt;</code></td><td><code>&lt;nav&gt;</code></td></tr>
                    <tr><td><code>&lt;div id="content"&gt;</code></td><td><code>&lt;section&gt;</code> / <code>&lt;main&gt;</code></td></tr>
                    <tr><td><code>&lt;div id="post"&gt;</code></td><td><code>&lt;article&gt;</code></td></tr>
                    <tr><td><code>&lt;div id="sidebar"&gt;</code></td><td><code>&lt;aside&gt;</code></td></tr>
                    <tr><td><code>&lt;div id="footer"&gt;</code></td><td><code>&lt;footer&gt;</code></td></tr>
                </tbody>
            </table>
            <p>Other HTML5 semantic tags: <code>&lt;figure&gt;</code>, <code>&lt;figcaption&gt;</code>, <code>&lt;details&gt;</code>, <code>&lt;summary&gt;</code>, <code>&lt;mark&gt;</code>, <code>&lt;time&gt;</code>.</p>
        `
    },
    {
        category: "Tags & Lists",
        question: "What is an Image Map (<code>&lt;map&gt;</code> &amp; <code>&lt;area&gt;</code>)?",
        answer: `
            <p>An Image Map lets you link different clickable regions on a single image to different web pages using <code>usemap="#name"</code>, <code>&lt;map&gt;</code>, and <code>&lt;area&gt;</code> coordinates.</p>
<pre class="code-block"><code>&lt;img src="image.jpeg" usemap="#sarfraz" width="600" height="900"&gt;
&lt;map name="sarfraz"&gt;
    &lt;area shape="rect" coords="15, 7, 587, 889" href="https://www.youtube.com/"&gt;
&lt;/map&gt;</code></pre>
        `
    },
    {
        category: "Tags & Lists",
        question: "Why are <code>&lt;embed&gt;</code>, <code>&lt;object&gt;</code>, and <code>&lt;iframe&gt;</code> tags used? How to create a nested webpage?",
        answer: `
            <p>All three embed external files, videos, or audio. <code>&lt;embed&gt;</code> and <code>&lt;object&gt;</code> are static, whereas <code>&lt;iframe&gt;</code> is dynamic and displays a nested webpage inside a webpage:</p>
<pre class="code-block"><code>&lt;iframe src="https://example.com" width="400" height="300" frameborder="0" scrolling="no"&gt;&lt;/iframe&gt;</code></pre>
        `
    },
    {
        category: "Basics",
        question: "Does <code>&lt;!DOCTYPE html&gt;</code> count as an HTML tag? What happens if we omit it? How many headings exist?",
        answer: `
            <ul>
                <li><strong>No</strong>, <code>&lt;!DOCTYPE html&gt;</code> is a document-type declaration (not an HTML tag) telling the browser to render in HTML5 standards mode. Without it, browsers fall back to Quirks Mode and HTML5 tags may behave improperly.</li>
                <li><strong>Headings:</strong> 6 levels from <code>&lt;h1&gt;</code> (largest) to <code>&lt;h6&gt;</code> (smallest).</li>
            </ul>
        `
    },
    {
        category: "Tags & Lists",
        question: "What is a <code>&lt;marquee&gt;</code> tag and its attributes? (Deprecated)",
        answer: `
            <p><code>&lt;marquee&gt;</code> scrolls text or images horizontally/vertically (legacy tag; use CSS Animations today). Attributes: <code>scrollamount</code>, <code>scrolldelay</code>, <code>direction</code> (left/right/up/down), <code>behavior</code> (scroll/slide/alternate), <code>loop</code>, <code>bgcolor</code>, <code>hspace</code>, <code>vspace</code>.</p>
<pre class="code-block"><code>&lt;marquee scrollamount="10" bgcolor="yellow" direction="right" behavior="alternate" loop="3"&gt;
    Hello, Sarfraz
&lt;/marquee&gt;</code></pre>
        `
    },
    {
        category: "Basics",
        question: "Why is a URL encoded in HTML? (Structure of a URL)",
        answer: `
            <p>URLs can only be transmitted over the Internet using the <strong>ASCII character-set</strong>. Characters outside ASCII (like spaces or special symbols) are converted to valid ASCII format (e.g., space becomes <code>+</code> or <code>%20</code>).</p>
            <p><strong>URL Parts:</strong> <code>scheme://prefix.domain:port/path/filename</code> (e.g., <code>https://www.sarfraz.com:80/index.html</code>).</p>
        `
    },
    {
        category: "HTML5 & Semantic",
        question: "What is the <code>&lt;canvas&gt;</code> element in HTML5? (Draw rectangle, line &amp; circle)",
        answer: `
            <p><code>&lt;canvas&gt;</code> is a 2D bitmap graphics container drawn via JavaScript (width/height are unitless numbers, not <code>px</code>).</p>
<pre class="code-block"><code>&lt;canvas id="myCanvas" width="300" height="200" style="border:1px solid #ccc;"&gt;&lt;/canvas&gt;
&lt;script&gt;
    let ctx = document.getElementById("myCanvas").getContext("2d");
    // Rectangle
    ctx.fillStyle = "green";
    ctx.fillRect(50, 50, 200, 100);
    // Line
    ctx.moveTo(0, 0); ctx.lineTo(200, 100); ctx.stroke();
    // Circle
    ctx.beginPath(); ctx.arc(95, 50, 40, 0, 2 * Math.PI); ctx.stroke();
&lt;/script&gt;</code></pre>
        `
    },
    {
        category: "HTML5 & Semantic",
        question: "What is SVG (Scalable Vector Graphics) and why use it over PNG/JPEG/GIF?",
        answer: `
            <p><strong>SVG</strong> is an XML-based vector image format. Unlike bitmap images (PNG, JPEG, GIF) made of pixel grids, SVG is infinitely scalable/zoomable without losing quality, editable in text editors, and great for logos &amp; icons (from flaticon.com). Don't use SVG for real camera photos (use JPEG).</p>
<pre class="code-block"><code>&lt;svg width="100" height="100"&gt;
    &lt;circle cx="50" cy="50" r="40" stroke="green" stroke-width="4" /&gt;
&lt;/svg&gt;</code></pre>
        `
    },
    {
        category: "Forms & Validation",
        question: "What are the new HTML5 form elements, <code>&lt;datalist&gt;</code>, and form validation attributes?",
        answer: `
            <ul>
                <li><strong>New Input Types:</strong> <code>date</code>, <code>time</code>, <code>datetime-local</code>, <code>email</code>, <code>number</code>, <code>range</code>, <code>search</code>, <code>tel</code>, <code>url</code>, <code>color</code>.</li>
                <li><strong>Validation Attributes:</strong> <code>required</code>, <code>minlength</code>, <code>maxlength</code>, <code>min</code>, <code>max</code>, <code>pattern</code>.</li>
                <li><strong><code>&lt;datalist&gt;</code>:</strong> Provides autocomplete dropdown options for an <code>&lt;input&gt;</code> (<code>input list="id"</code> matches <code>datalist id="id"</code>).</li>
            </ul>
<pre class="code-block"><code>&lt;input list="Country" placeholder="Select Country"&gt;
&lt;datalist id="Country"&gt;
    &lt;option value="India"&gt;
    &lt;option value="Japan"&gt;
&lt;/datalist&gt;</code></pre>
        `
    },
    {
        category: "HTML5 & Semantic",
        question: "HTML5 Audio &amp; Video formats, <code>&lt;progress&gt;</code> vs <code>&lt;meter&gt;</code>, <code>&lt;figure&gt;</code> &amp; <code>&lt;figcaption&gt;</code>?",
        answer: `
            <ul>
                <li><strong>Video Formats:</strong> MP4, WebM, OGG. <strong>Audio Formats:</strong> MP3, WAV, OGG (<code>&lt;audio controls&gt;&lt;source src="song.mp3" type="audio/mpeg"&gt;&lt;/audio&gt;</code>).</li>
                <li><strong><code>&lt;progress&gt;</code> vs <code>&lt;meter&gt;</code>:</strong> <code>&lt;progress max="100" value="30"&gt;</code> shows task completion progress (downloading/uploading). <code>&lt;meter min="0" max="100" value="90" low="15" high="60"&gt;</code> measures a scalar gauge within a known range (speed, temperature, disk usage).</li>
                <li><strong><code>&lt;figure&gt;</code> &amp; <code>&lt;figcaption&gt;</code>:</strong> Wraps diagrams/images with a semantic caption for SEO &amp; accessibility.</li>
            </ul>
        `
    }
];