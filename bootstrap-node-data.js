var PAGE_CONFIG = {
    title: "Bootstrap 5 & Node.js Interview Q&A",
    subtitle: "Responsive Grid, Navbar, Breakpoints, Utilities, Node.js, Express & MongoDB",
    activeNav: "Bootstrap 5.html"
};

var QA_DATA = [
    {
        category: "Bootstrap 5",
        question: "What is nav and its classes in Bootstrap 5? How to hide something till sm (576px), change breakpoints, and make headings/paragraphs responsive?",
        answer: `
            <p>We use <code>nav</code> / <code>navbar</code> in Bootstrap to create responsive navigation bars on websites.</p>
            <h5 class="bg-primary text-white text-center py-2 rounded">How to use Navbar (Step-by-Step)</h5>
            <ul>
                <li><strong>Step 1:</strong> Use <code>navbar</code> class and <code>navbar-dark</code> / <code>navbar-light</code> for text contrast.
                    <div class="edit_image"><img src="images/nav/nav1.jpeg" class="img-fluid" alt="Navbar step 1"></div>
                    <h6 class="bg-primary text-white px-2 py-1 rounded mt-2">Hide something for different screens (<code>d-none d-sm-block</code>)</h6>
                    <div class="edit_image"><img src="images/hideSomthing.png" class="img-fluid" alt="Hide elements by screen"></div>
                    <h6 class="bg-primary text-white px-2 py-1 rounded mt-2">Change breakpoint for different screens</h6>
                    <div class="edit_image"><img src="images/changeBreakpoint.png" class="img-fluid" alt="Change breakpoint"></div>
                    <h6 class="bg-primary text-white px-2 py-1 rounded mt-2">Responsive paragraph and headings</h6>
                    <p>Bootstrap 5 uses RFS (Responsive Font Sizes) automatically for headings &amp; <code>.display-1</code> to <code>.display-6</code>, or you can use <code>fs-1</code> to <code>fs-6</code> classes.</p>
                </li>
                <li><strong>Step 2:</strong> Use <code>navbar-brand</code> class for logo inside <code>&lt;a&gt;</code> tag.
                    <div class="edit_image"><img src="images/nav/nav2.jpeg" class="img-fluid" alt="navbar-brand"></div>
                </li>
                <li><strong>Step 3:</strong> Use <code>navbar-nav</code> on <code>&lt;ul&gt;</code>, <code>nav-item</code> on <code>&lt;li&gt;</code>, and <code>nav-link</code> on <code>&lt;a&gt;</code>.
                    <div class="edit_image"><img src="images/nav/nav4.jpeg" class="img-fluid" alt="nav4"></div>
                    <div class="edit_image"><img src="images/nav/nav41.jpeg" class="img-fluid" alt="nav41"></div>
                    <div class="edit_image"><img src="images/nav/nav_output.jpeg" class="img-fluid" alt="nav output"></div>
                </li>
                <li><strong>Step 4:</strong> Use <code>navbar-expand-lg/md/sm</code> to align menu items horizontally above that breakpoint.
                    <div class="edit_image"><img src="images/nav/nav_expand.jpg" class="img-fluid" alt="navbar expand"></div>
                    <p>Output up to large screen:</p>
                    <div class="edit_image"><img src="images/nav/expand_output.jpeg" class="img-fluid" alt="expand output"></div>
                    <p>Output below large screen:</p>
                    <div class="edit_image"><img src="images/nav/small_screen.jpeg" class="img-fluid" alt="small screen"></div>
                </li>
                <li><strong>Step 5 &amp; 6 (Dropdown):</strong> Use <code>dropdown</code>, <code>dropdown-menu</code>, <code>dropdown-item</code>, <code>dropdown-toggle</code> and <code>data-bs-toggle="dropdown"</code> (<code>data-toggle</code> in v4).
                    <div class="edit_image"><img src="images/nav/dropdown.jpeg" class="img-fluid" alt="dropdown"></div>
                    <div class="edit_image"><img src="images/nav/dropdow_toggle.jpeg" class="img-fluid" alt="dropdown toggle"></div>
                    <div class="edit_image"><img src="images/nav/dropdown_toggle_output1.jpeg" class="img-fluid" alt="dropdown output"></div>
                </li>
                <li><strong>Step 7, 8 &amp; 9 (Search Form &amp; Spacing):</strong> Use <code>d-flex</code> (or <code>form-inline</code> in v4), <code>form-control</code>, <code>btn btn-outline-success</code>, and <code>me-auto</code> / <code>mr-auto</code>.
                    <div class="edit_image"><img src="images/nav/form.jpeg" class="img-fluid" alt="nav form"></div>
                    <div class="edit_image"><img src="images/nav/mr.jpeg" class="img-fluid" alt="mr-auto"></div>
                    <div class="edit_image"><img src="images/nav/my.jpeg" class="img-fluid" alt="my-2"></div>
                </li>
                <li><strong>Step 10 &amp; 11 (Toggler &amp; Collapse):</strong> Add <code>navbar-toggler</code> with <code>navbar-toggler-icon</code> and target the <code>collapse navbar-collapse</code> div by ID.
                    <div class="edit_image"><img src="images/nav/navbar_toggler.jpeg" class="img-fluid" alt="navbar toggler"></div>
                    <div class="edit_image"><img src="images/nav/collapse.jpeg" class="img-fluid" alt="collapse"></div>
                    <div class="edit_image"><img src="images/nav/id.jpeg" class="img-fluid" alt="id target"></div>
                    <div class="edit_image"><img src="images/nav/output.jpeg" class="img-fluid" alt="output"></div>
                    <div class="edit_image"><img src="images/nav/output1.jpeg" class="img-fluid" alt="output 1"></div>
                    <div class="edit_image"><img src="images/nav/collapse_output.png" class="img-fluid" alt="collapse output"></div>
                </li>
            </ul>
        `
    },
    {
        category: "Bootstrap 5",
        question: "Table in Bootstrap 5. What is collapse / data-bs-target / data-bs-toggle='collapse'?",
        answer: `
            <div class="edit_image"><img src="images/boot_table.png" class="img-fluid" alt="Bootstrap table"></div>
            <h5 class="text-center mt-4">collapse / data-target / data-toggle="collapse"</h5>
            <p>Whenever we want to toggle (hide/show content) on click of any anchor tag or button, we use <code>data-bs-toggle="collapse"</code> (<code>data-toggle="collapse"</code> in v4) with <code>href="#id"</code> or <code>data-bs-target="#id"</code>.</p>
            <div class="edit_image"><img src="images/nav/collapseExa.png" class="img-fluid" alt="Collapse anchor example"></div>
            <div class="edit_image"><img src="images/nav/collapseExa_btn.png" class="img-fluid" alt="Collapse button example"></div>
            <div class="edit_image"><img src="images/nav/collapse_output.png" class="img-fluid" alt="Collapse output"></div>
        `
    },
    {
        category: "Bootstrap 5",
        question: "Define container, container-fluid, and breakpoints in Bootstrap 5?",
        answer: `
            <p>
                <code>class="container"</code> sets a responsive fixed <code>max-width</code> at each breakpoint (and 100% width below <code>sm</code>), centering content with horizontal padding.<br>
                <code>class="container-fluid"</code> spans <code>width: 100%</code> across all viewport sizes. Bootstrap 5 has 6 breakpoints (<code>xs</code>, <code>sm</code>, <code>md</code>, <code>lg</code>, <code>xl</code>, <code>xxl</code>).
            </p>
            <div class="edit_image"><img src="images/breakpoint.png" class="img-fluid" alt="Bootstrap breakpoints"></div>
        `
    },
    {
        category: "Bootstrap 5",
        question: "Define Bootstrap 5 and how to use it (CDN vs Download, v4 vs v5)?",
        answer: `
            <p>
                Bootstrap 5 is a front-end framework (HTML, CSS &amp; JavaScript) used to build responsive, mobile-first websites quickly using a 12-column grid system, utility classes, and prebuilt components (buttons, alerts, pagination, navbar, carousel, tabs, accordion, scrollspy, modals, forms).
                <br><a href="https://getbootstrap.com/docs/5.0/getting-started/introduction/" target="_blank">Bootstrap 5 Documentation</a>
            </p>
            <h5 class="bg-primary text-white text-center py-2 rounded">How to use it</h5>
            <ul>
                <li>Download from <a href="https://getbootstrap.com/docs/5.3/getting-started/introduction/" target="_blank">getbootstrap.com</a>
                    <div class="edit_image"><img src="images/bootsHow.png" class="img-fluid" alt="Bootstrap setup"></div>
                </li>
                <li>Implement via CDN path:
                    <div class="edit_image"><img src="images/boots2.png" class="img-fluid" alt="Bootstrap CDN"></div>
                </li>
                <li>Implement via downloaded files:
                    <div class="edit_image"><img src="images/b_cdn.png" class="img-fluid" alt="Downloaded file 1"></div>
                    <div class="edit_image"><img src="images/bootd2.png" class="img-fluid" alt="Downloaded file 2"></div>
                </li>
                <li>Where to use <code>bundle.js</code> and difference between v4 and v5:
                    <div class="edit_image"><img src="images/bootd.png" class="img-fluid" alt="Bootstrap v4 vs v5"></div>
                </li>
            </ul>
        `
    },
    {
        category: "Bootstrap 5",
        question: "Grid, col class and Bootstrap flow?",
        answer: `
            <div class="edit_image"><img src="images/grid_col_class.png" class="img-fluid" alt="Grid and col classes"></div>
        `
    },
    {
        category: "Bootstrap 5",
        question: "What is Typography in Bootstrap 5?",
        answer: `
            <p>Typography is used to style text, headings (<code>h1</code>–<code>h6</code>, <code>.display-*</code>), lead paragraphs, and text alignment/weights.</p>
            <div class="edit_image"><img src="images/typography.png" class="img-fluid" alt="Bootstrap typography"></div>
        `
    },
    {
        category: "Bootstrap 5",
        question: "Column / Flex in Bootstrap? How to apply different margin/padding and column widths across breakpoints?",
        answer: `
            <div class="edit_image"><img src="images/grid_bootstrap.png" class="img-fluid" alt="Grid Bootstrap"></div>
            <h5 class="text-center bg-primary text-white py-2 rounded mt-3">Different Margin/Padding in Different Screen Sizes</h5>
            <div class="edit_image"><img src="images/different_class_in_different_breakpoint.png" class="img-fluid" alt="Responsive spacing"></div>
            <h5 class="text-center bg-primary text-white py-2 rounded mt-3">6 col (0–575px), 7 col (576px–991px), 6 col (992px+)</h5>
            <div class="edit_image"><img src="images/different_col-at-different-screen.png" class="img-fluid" alt="Responsive columns"></div>
        `
    },

    // ====== NODE.JS SECTION ======

    {
        category: "Node.js",
        question: "What is Node.js and how to run JS code in Node.js? Define terminal.",
        answer: `
            <p>Node.js is an open-source, cross-platform JavaScript runtime environment built on Chrome's V8 engine that allows running JavaScript outside the browser (on servers/terminals).</p>
            <div class="edit_image"><img src="images/node/definition_node.js" class="img-fluid" alt="Node.js definition"></div>
        `
    },
    {
        category: "Node.js",
        question: "Types of functions in Node.js?",
        answer: `
            <div class="edit_image"><img src="images/node/waytowrite_function.png" class="img-fluid" alt="Functions in Node.js"></div>
        `
    },
    {
        category: "Node.js",
        question: "Explain Node.js in detail: running files, REPL, creating a server, nodemon, fs & os modules.",
        answer: `
            <p>
                Use <code>ls</code> (or <code>dir</code>) to list files, then run <code>node .\\src\\test.js</code> in terminal to execute your file.<br>
                Use <code>clear</code> (or <code>cls</code>) to clear terminal. Type <code>node</code> to enter Node REPL (<code>.exit</code> to quit).
            </p>
            <div class="edit_image"><img src="images/node/node.js_server.png" class="img-fluid" alt="Node.js server and modules"></div>
        `
    },
    {
        category: "Node.js",
        question: "How to start a project in Node.js? What is the core technology / engine of Node.js?",
        answer: `
            <p>The core technology of Node.js is Google's <strong>V8 JavaScript Engine</strong> (plus <strong>libuv</strong> for the asynchronous event loop).</p>
            <p>Initialize a new Node.js project using <code>npm init -y</code> (creates <code>package.json</code>).</p>
            <div class="edit_image"><img src="images/node/node.js_server.png" class="img-fluid" alt="Start Node.js project"></div>
            <div class="link"><a href="https://www.youtube.com/watch?v=0uZ_ZnlEJ68" target="_blank">YouTube Tutorial</a></div>
        `
    },
    {
        category: "Node.js",
        question: "How to create a server with Express.js, define API, use nodemon, and understand server vs API vs database?",
        answer: `
            <ul>
                <li><strong>Server:</strong> Listens for incoming HTTP requests and sends responses.</li>
                <li><strong>API:</strong> Set of routes/endpoints (e.g. <code>GET /api/users</code>) connecting frontend with backend logic.</li>
                <li><strong>Database:</strong> Persistent storage (MongoDB, MySQL, PostgreSQL).</li>
                <li><strong>Nodemon:</strong> Automatically restarts your Node server whenever you save code changes (<code>nodemon server.js</code>).</li>
            </ul>
            <div class="edit_image"><img src="images/node/express_server.png" class="img-fluid" alt="Express server"></div>
        `
    },
    {
        category: "Node.js",
        question: "What is a Database (SQL vs NoSQL) and how to install & connect MongoDB with Node.js?",
        answer: `
            <p>A <strong>Database</strong> is an organized collection of structured data stored electronically for fast retrieval and updates:</p>
            <ul>
                <li><strong>SQL (Relational - MySQL, PostgreSQL):</strong> Stores data in tables with rows and columns and fixed schemas.</li>
                <li><strong>NoSQL (Document - MongoDB):</strong> Stores data in flexible JSON-like documents (BSON) inside collections.</li>
            </ul>
            <p><strong>Setup MongoDB:</strong> Download <strong>MongoDB Community Server</strong> + <strong>MongoDB Compass</strong> (GUI), or use cloud <strong>MongoDB Atlas</strong>, and connect in Node.js using <code>mongoose</code>:</p>
<pre class="code-block"><code>const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/mydb")
    .then(() =&gt; console.log("MongoDB Connected!"))
    .catch(err =&gt; console.error(err));</code></pre>
        `
    },

    // ====== NEWLY ADDED BOOTSTRAP 5 & NODE.JS INTERVIEW QUESTIONS ======

    {
        category: "Bootstrap 5",
        question: "What are the key differences between Bootstrap 4 and Bootstrap 5?",
        answer: `
            <ul>
                <li><strong>No jQuery:</strong> Bootstrap 5 uses pure Vanilla JavaScript (lighter &amp; faster, works cleaner with React).</li>
                <li><strong>Attributes Updated:</strong> <code>data-toggle</code> &rarr; <code>data-bs-toggle</code>, <code>data-target</code> &rarr; <code>data-bs-target</code>.</li>
                <li><strong>Spacing Classes (RTL support):</strong> <code>ml-*</code> / <code>mr-*</code> changed to <code>ms-*</code> (margin-start) / <code>me-*</code> (margin-end). Same for <code>pl/pr</code> &rarr; <code>ps/pe</code>.</li>
                <li><strong>New Breakpoint:</strong> Added <code>xxl</code> (&ge;1400px).</li>
                <li><strong>New Components &amp; Utilities:</strong> Offcanvas sidebar, Floating labels, Accordion component, <code>g-*</code> grid gutters.</li>
            </ul>
        `
    },
    {
        category: "Bootstrap 5",
        question: "How do Flexbox & Gutter utility classes work in Bootstrap 5?",
        answer: `
            <ul>
                <li><code>d-flex</code> enables Flexbox; combine with <code>flex-column</code> or <code>flex-md-row</code> for responsive direction.</li>
                <li><code>justify-content-between / center / around</code> aligns items horizontally.</li>
                <li><code>align-items-center / start / end</code> aligns items vertically.</li>
                <li><code>g-3</code>, <code>gx-4</code>, <code>gy-2</code> control spacing (gutters) between grid columns/rows; <code>gap-2</code> works inside <code>d-flex</code> or <code>d-grid</code>.</li>
            </ul>
        `
    },
    {
        category: "Node.js",
        question: "What is package.json vs package-lock.json, and CommonJS (require) vs ES Modules (import)?",
        answer: `
            <ul>
                <li><strong class="text-info">package.json:</strong> Project manifest storing metadata, scripts (<code>"dev": "nodemon index.js"</code>), and dependency version ranges (<code>^</code> / <code>~</code>).</li>
                <li><strong class="text-info">package-lock.json:</strong> Locks the exact installed versions of every package and sub-dependency so the project behaves identically on every developer's machine and server.</li>
                <li><strong class="text-info">CommonJS vs ES Modules:</strong> CommonJS uses <code>require()</code> and <code>module.exports</code> (default in older Node). ES Modules use <code>import</code> and <code>export</code> (enable by adding <code>"type": "module"</code> in <code>package.json</code>).</li>
            </ul>
        `
    },
    {
        category: "Node.js",
        question: "What is Middleware in Express.js? Give an example with express.json() and error handling.",
        answer: `
            <p><strong>Middleware</strong> functions have access to the request object (<code>req</code>), response object (<code>res</code>), and the <code>next()</code> function. They run between receiving a request and sending the final response (used for parsing JSON, authentication checks, logging, CORS).</p>
<pre class="code-block"><code>const express = require("express");
const app = express();

// Built-in middleware to parse JSON request body
app.use(express.json());

// Custom logger middleware
app.use((req, res, next) =&gt; {
    console.log(req.method, req.url);
    next(); // Pass control to next route
});

app.get("/api/test", (req, res) =&gt; {
    res.json({ ok: true });
});

app.listen(5000, () =&gt; console.log("Server running on port 5000"));</code></pre>
        `
    }
];