var PAGE_CONFIG = {
    title: "GitHub & Bootstrap 5 Notes",
    subtitle: "GitHub Repository, GitHub Desktop, GitHub Pages Hosting & Bootstrap 5 Grid/Breakpoints (From PDF)",
    activeNav: "github-bootstrap.html"
};

var QA_DATA = [
    {
        category: "GitHub",
        question: "How to create a GitHub repository, upload big project files using GitHub Desktop, and host a live website using GitHub Pages?",
        answer: `
            <p>Follow these exact steps to upload large projects and host your static website live for free on GitHub:</p>
            <ol>
                <li>Go to your GitHub profile (e.g. <code>https://github.com/Srz20/</code>) and create a <strong>New Repository</strong>.</li>
                <li>Open <strong>GitHub Desktop</strong> installed on Windows (this allows uploading large project folders easily).</li>
                <li>Click <strong>Add &rarr; Clone Repository</strong> (or paste the HTTPS URL copied from GitHub's <strong>Code</strong> button) &rarr; Click <strong>Clone</strong>.</li>
                <li>Once cloned, click <strong>"Show in Explorer"</strong> (you will see the <code>.git</code> folder inside) and paste all your project files here (make sure <code>index.html</code> is in the root folder).</li>
                <li>Return to GitHub Desktop — you will see all new files listed in green &rarr; Enter a summary &rarr; Click <strong>Commit to main</strong> &rarr; Click <strong>Push origin</strong> (wait until 100% uploaded).</li>
                <li>Go back to your repository on GitHub in the browser &rarr; Click <strong>Settings &rarr; Pages</strong>.</li>
                <li>Under <strong>Branch</strong>, change "None" to <strong>main</strong> &rarr; Save. Wait a minute, refresh Settings &rarr; Pages, and your live website URL will appear!</li>
            </ol>
            <p class="text-info fw-bold">How to download/copy source code of a website (from PDF Page 6):</p>
            <p>Reference video from PDF: <em>How to Download source code of any website | Latest Trick - YouTube (KTGB12621)</em>, or press <code>Ctrl + U</code> / DevTools Sources in browser for learning static front-end structure.</p>
        `
    },
    {
        category: "GitHub",
        question: "Essential Git & GitHub CLI Commands every developer should know",
        answer: `
<pre class="code-block"><code>git init                          # Initialize a local Git repository
git status                        # Check modified/untracked files
git add .                         # Stage all changes
git commit -m "Initial commit"    # Save snapshot to local history
git remote add origin &lt;url&gt;       # Link local repo to GitHub
git push -u origin main           # Upload commits to GitHub
git pull origin main              # Fetch &amp; merge latest changes from GitHub
git clone &lt;url&gt;                   # Download an existing GitHub repo
git checkout -b feature-branch    # Create &amp; switch to a new branch</code></pre>
        `
    },
    {
        category: "Bootstrap 5",
        question: "What is Bootstrap 5? Key components, VS Code Word Wrap & Bootstrap Flow.",
        answer: `
            <p>
                <strong>Bootstrap 5</strong> is a front-end framework (HTML, CSS, JS) that speeds up responsive web design with a 12-column grid system, utility classes, and ready-made components: <strong>Pagination, Accordion, Carousel, Navs &amp; Tabs, Scrollspy, Forms, Alerts, Buttons</strong>.
            </p>
            <p><strong>VS Code Tip:</strong> Press <strong>Alt + Z</strong> (View &rarr; Word Wrap) to wrap long CDN lines cleanly.</p>
            <p><strong>Bootstrap Flow:</strong> <code>container &rarr; row &rarr; column &rarr; content (text/image)</code></p>
<pre class="code-block"><code>&lt;div class="container"&gt;
    &lt;div class="row"&gt;
        &lt;div class="col"&gt;
            &lt;p&gt;Hello&lt;/p&gt;
        &lt;/div&gt;
    &lt;/div&gt;
&lt;/div&gt;</code></pre>
        `
    },
    {
        category: "Bootstrap 5",
        question: "Bootstrap 5 Breakpoints & Container Types (.container vs .container-fluid vs .container-{bp})",
        answer: `
            <p>A <code>.row</code> is divided into <strong>12 columns</strong>. Three container types exist:</p>
            <ul>
                <li><code>.container</code> — Responsive fixed max-width at each breakpoint with left/right margin (100% on xs &lt;576px).</li>
                <li><code>.container-fluid</code> — Always <code>width: 100%</code> across every screen size.</li>
                <li><code>.container-{sm|md|lg|xl|xxl}</code> — 100% wide until the specified breakpoint, then fixed max-width.</li>
            </ul>
            <table class="table table-bordered table-sm">
                <thead class="table-dark"><tr><th>Breakpoint</th><th>Class Infix</th><th>Dimensions</th><th>.container Max-Width</th></tr></thead>
                <tbody>
                    <tr><td>X-Small</td><td><em>None</em></td><td>0px – 575px (&lt;576px)</td><td>100%</td></tr>
                    <tr><td>Small</td><td><code>sm</code></td><td>&ge;576px</td><td>540px</td></tr>
                    <tr><td>Medium</td><td><code>md</code></td><td>&ge;768px</td><td>720px</td></tr>
                    <tr><td>Large</td><td><code>lg</code></td><td>&ge;992px</td><td>960px</td></tr>
                    <tr><td>Extra Large</td><td><code>xl</code></td><td>&ge;1200px</td><td>1140px</td></tr>
                    <tr><td>Extra Extra Large</td><td><code>xxl</code></td><td>&ge;1400px</td><td>1320px</td></tr>
                </tbody>
            </table>
        `
    },
    {
        category: "Bootstrap 5",
        question: "Bootstrap 5 Grid Classes: col-*, col-auto, offset-*, order-*, alignment, images & tables.",
        answer: `
            <ul>
                <li><strong>Column Widths:</strong> <code>col-1</code> to <code>col-12</code> (e.g., two <code>col-6</code>, or <code>col-8</code> + <code>col-4</code>). <code>col-auto</code> sizes the column strictly to its content width.</li>
                <li><strong>Offset:</strong> <code>offset-1</code> adds 1 column of empty space from the left.</li>
                <li><strong>Order:</strong> <code>order-lg-1</code>, <code>order-lg-2</code>, <code>order-lg-3</code> changes visual column order on large screens.</li>
                <li><strong>Row Alignment:</strong> <code>justify-content-center</code> (horizontal) and <code>align-items-start / center</code> (vertical).</li>
                <li><strong>Text &amp; Color Utilities:</strong> <code>text-center</code>, <code>text-end</code>, <code>bg-danger text-white</code>.</li>
                <li><strong>Images:</strong> <code>class="img-fluid"</code> makes images responsive; <code>class="rounded"</code> rounds corners.</li>
                <li><strong>Tables:</strong> Use <code>class="table"</code>, and wrap wide tables inside <code>&lt;div class="table-responsive"&gt;</code> for mobile scrolling.</li>
            </ul>
        `
    }
];