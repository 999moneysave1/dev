var PAGE_CONFIG = {
    title: "WordPress Interview & Practical Q&A",
    subtitle: "Installation, Elementor, Plugins, Themes, Migration, Security & Custom Development",
    activeNav: "wordPress.html"
};
var QA_DATA = [
    {
        category: "Setup & Elementor",
        question: "What are the steps followed for installing WordPress? How to create website using template (Astra/Elementor), inner-section, header/footer & responsive design?",
        answer: `
            <ul>
                <li>Download WordPress from <code>www.wordpress.org</code></li>
                <li>Extract the downloaded files and upload it on your web server or localhost.</li>
                <li>Open your web browser and navigate to the WordPress file path to see the installer.</li>
                <li>Select your preferred language, enter MySQL database details, and enter site &amp; admin details.</li>
                <li>Click "Install WordPress" and log in via <code>/wp-admin</code>.</li>
            </ul>
            <p class="fw-bold text-danger">Ways to install WordPress locally (XAMPP) and show content:</p>
            <ul>
                <li>Install XAMPP and WordPress from <code>www.wordpress.org</code>.</li>
                <li>Go to XAMPP Control Panel and start Apache and MySQL.</li>
                <li>Go to <code>xampp/htdocs</code>, paste and extract WordPress, and rename the folder (e.g., <code>wordpresstest</code>).</li>
                <li>Open <code>http://localhost/phpmyadmin/</code> and create a new database (e.g., <code>machine-test-db</code>).</li>
                <li>Open <code>http://localhost/wordpresstest</code> in browser &rarr; Select English &rarr; Let's go!</li>
                <li>Enter database name (<code>machine-test-db</code>), username (<code>root</code>), password (blank), table prefix (<code>wp_</code>) &rarr; Submit &rarr; Run installation.</li>
                <li>Enter Site Title, Admin Username, Password, Email &rarr; Install WordPress &rarr; Login at <code>http://localhost/wordpresstest/wp-admin</code>.</li>
                <li><a href="https://www.youtube.com/watch?v=RtXA60HewUw" target="_blank">YouTube Tutorial Link</a></li>
            </ul>

            <h5 class="text-center text-primary text-uppercase mt-3">Ways to create website using template (Astra + Elementor)</h5>
            <ul class="list-group mb-3">
                <li class="list-group-item active">Go to Appearance &rarr; Themes and delete unused themes.</li>
                <li class="list-group-item">Search and install the <strong>"Astra"</strong> theme &rarr; Activate it.</li>
                <li class="list-group-item">Click Astra on the left panel &rarr; Install <strong>Starter Templates</strong> plugin to import 280+ ready templates.</li>
                <li class="list-group-item">Select your template, submit and build your website.</li>
                <li class="list-group-item">Click <strong>"Edit with Elementor"</strong> to drag &amp; drop and customize sections.</li>
                <li class="list-group-item">Optionally install <strong>"Livemesh Addons for Elementor"</strong> for 30+ extra widgets.</li>
                <li class="list-group-item">
                    If changing text, paste/edit from the title/text tab so unwanted whitespace isn't copied:
                    <div class="edit_image p-2">
                        <img src="images/wp/text_writing.png" class="img-fluid border border-primary" alt="Text editing">
                    </div>
                </li>
                <li class="list-group-item">
                    Convert 2 columns into 4 columns in Elementor:
                    <div class="edit_image p-2">
                        <img src="images/wp/elementor.png" class="img-fluid border border-primary" alt="Elementor columns">
                    </div>
                </li>
                <li class="list-group-item">
                    Set background video and sections under it:
                    <div class="edit_image p-2">
                        <img src="images/wp/bc_video.png" class="img-fluid border border-primary" alt="Background video">
                    </div>
                </li>
            </ul>

            <h5 class="text-primary text-center">How to add inner-section using flexbox</h5>
            <div class="edit_image"><img src="images/wp/flexbox_innersection.png" class="img-fluid border border-primary" alt="Flexbox inner section"></div>

            <h5 class="text-primary text-center mt-3">How to add header and footer</h5>
            <div class="edit_image"><img src="images/wp/heder_footer_editor.png" class="img-fluid border border-primary" alt="Header footer editor"></div>
            <div class="text-center my-2"><a href="https://www.youtube.com/watch?v=hRgRurQxw6s" target="_blank">How to change text color on hover</a></div>

            <h5 class="text-primary text-center mt-3">How to make the content/section responsive</h5>
            <p>Click the Responsive Mode icon (Desktop/Tablet/Mobile) at the bottom of the Elementor panel, select Mobile/Tablet, and adjust layout/sizes specifically for that screen.</p>
            <div class="edit_image"><img src="images/wp/responsive.png" class="img-fluid border border-primary" alt="Responsive settings"></div>
        `
    },
    {
        category: "Pages & Posts",
        question: "Is WordPress safe and secure? How to create pages & custom header/footer for different pages?",
        answer: `
            <p>WordPress is safe and secure to operate, provided you keep WordPress core, themes, and plugins updated to the latest versions and use strong passwords.</p>
            <p class="fw-bold text-danger">Steps to create pages on WordPress:</p>
            <ul>
                <li>Go to Dashboard &rarr; Pages &rarr; Add New.</li>
                <li>Enter page title (e.g., Home, About, Contact) and write content below.</li>
                <li>Click <strong>Publish</strong> to make it live.</li>
                <li>Use <strong>Quick Edit</strong> to change Title, Slug (URL), Password protection, Parent page, or Status.</li>
                <li><strong>Trash</strong> moves a page to trash (can be restored later).</li>
            </ul>
            <p><a href="https://www.youtube.com/watch?v=xFu1AlBpkcw" target="_blank">How to create custom header &amp; footer for different pages (YouTube)</a></p>
        `
    },
    {
        category: "Pages & Posts",
        question: "Limitations of WordPress? How to create/publish a Post, Categories & Limit Posts per Page (Pagination)?",
        answer: `
            <p><strong>Disadvantages / Limitations of WordPress:</strong></p>
            <ul>
                <li>Using too many plugins can make the website heavy and slow.</li>
                <li>PHP knowledge is required for deep custom modifications.</li>
                <li>Frequent updates require regular backups to prevent compatibility issues.</li>
            </ul>
            <p class="fw-bold text-danger">How to Create &amp; Publish a Post:</p>
            <ul>
                <li>Dashboard &rarr; Posts &rarr; Add New &rarr; Add Title, Description, Featured Image, Excerpt, Categories &amp; Tags.</li>
                <li><strong>Categories:</strong> Group posts into broad topics (e.g., Shirt, Android App) via Posts &rarr; Categories.</li>
                <li><strong>Sub-categories under Menu:</strong> Go to Appearance &rarr; Menus, add Pages/Categories to menu structure, and drag child items slightly right underneath parent items.</li>
            </ul>
            <p class="fw-bold text-danger">How to Limit Posts per Page (Pagination):</p>
            <p>Go to <strong>Settings &rarr; Reading &rarr; Blog pages show at most</strong> &rarr; Set number (e.g., 4) &rarr; Save Changes.</p>
        `
    },
    {
        category: "Themes & Basics",
        question: "When was WordPress released? What is a Theme, where to put it in htdocs, and how to set a static Home Page?",
        answer: `
            <p>WordPress was initially released on <strong>27th May 2003</strong> by Matt Mullenweg and Mike Little, and announced as open source under GPL.</p>
            <p class="fw-bold text-danger">What is Theme?</p>
            <p>A theme controls the visual design and layout of your WordPress website (e.g., e-commerce theme, travel theme) without needing to write code from scratch.</p>
            <p class="fw-bold text-danger">Two ways to install a Theme:</p>
            <ol>
                <li><strong>From Dashboard:</strong> Appearance &rarr; Themes &rarr; Add New &rarr; Search (e.g., Astra, Zita) &rarr; Install &rarr; Activate.</li>
                <li><strong>Manually in htdocs:</strong> Download theme ZIP from <code>wordpress.org/themes/</code> &rarr; extract inside <code>xampp/htdocs/project-name/wp-content/themes/</code> &rarr; activate from Dashboard.</li>
            </ol>
            <p class="fw-bold text-danger">Set a Static Page as Home Page:</p>
            <p>Go to <strong>Settings &rarr; Reading &rarr; Your homepage displays: A static page</strong> &rarr; Select Home Page from dropdown &rarr; Save Changes (or via Appearance &rarr; Customize &rarr; Homepage Settings).</p>
        `
    },
    {
        category: "Menus & Widgets",
        question: "Latest version of WordPress? How to add Social Media Icons, Custom Links (#) in Menus, tel: and mailto:?",
        answer: `
            <p>WordPress 6.x is the current major release branch (e.g., 6.4+ / 6.7+).</p>
            <p class="fw-bold text-danger">Custom Links (Non-clickable parent menu):</p>
            <p>Go to Appearance &rarr; Menus &rarr; Custom Links &rarr; Set URL as <code>#</code> and Link Text as "All Categories" &rarr; Add to Menu, then place sub-menu items underneath it.</p>
            <p class="fw-bold text-danger">Social Media Icons, Call &amp; Email links:</p>
            <ul>
                <li>Install plugin <strong>"Simple Social Icons"</strong> &rarr; Appearance &rarr; Widgets &rarr; Place widget &amp; enter URLs.</li>
                <li>Phone call link: <code>tel:8757960960</code></li>
                <li>Email link: <code>mailto:pioneer25me@gmail.com</code></li>
            </ul>
        `
    },
    {
        category: "Plugins & Forms",
        question: "System requirements for WordPress? How to reorder posts, add Contact Form 7, store submissions (CFDB7), reCAPTCHA v3 & Redirect?",
        answer: `
            <p><strong>System Requirements:</strong> PHP 7.4+ (8.x recommended), MySQL 5.7+ or MariaDB, Apache/Nginx server (XAMPP/WAMP/LAMP/MAMP).</p>
            <p class="fw-bold text-danger">Change order of posts:</p>
            <p>Install plugin <strong>"Simple Custom Post Order"</strong> &rarr; Settings &rarr; SCPOrder &rarr; Check Posts &rarr; Update &rarr; Drag and drop posts under All Posts.</p>
            <p class="fw-bold text-danger">Contact Form 7 Setup &amp; Mail Body:</p>
            <p>Install &amp; activate <strong>Contact Form 7</strong> &rarr; Contact &rarr; Add New &rarr; Copy generated shortcode onto any page. Under Mail tab, set To/From emails and Message Body:</p>
<pre class="code-block"><code>Name : [your-name]
Email : [your-email]
Message : [your-message]</code></pre>
            <p>Check "Use HTML content type". (<a href="https://www.youtube.com/watch?v=GUsMJEpbAm4&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=27" target="_blank">YouTube Link</a>)</p>
            <ul>
                <li><strong>Save Form 7 Data in Dashboard:</strong> Install addon plugin <strong>"Contact Form 7 Database Addon – CFDB7"</strong>.</li>
                <li><strong>Redirect to Thank You Page:</strong> Install plugin <strong>"Redirection for Contact Form 7"</strong> &rarr; Edit Form &rarr; Actions &rarr; Redirect &rarr; Select Thank You page. (<a href="https://www.youtube.com/watch?v=MsTWKCx3OuA" target="_blank">YouTube Link</a>)</li>
            </ul>
        `
    },
    {
        category: "Themes & Basics",
        question: "What is CMS and WordPress? (XAMPP setup overview)",
        answer: `
            <p>
                <strong>CMS (Content Management System):</strong> Software used to create, manage, and modify digital website content (images, text, videos) without writing code from scratch. WordPress is the world's most popular CMS (written in PHP + MySQL, licensed under GPL).
            </p>
            <ul>
                <li>Download WordPress: <a href="https://wordpress.org/download/" target="_blank">wordpress.org/download</a></li>
                <li>Download XAMPP: <a href="https://www.apachefriends.org/download.html" target="_blank">apachefriends.org</a> (XAMPP for Windows, LAMPP for Linux, MAMPP for Mac)</li>
            </ul>
            <div class="edit_image">
                <img src="images/xampp.png" class="img-fluid" alt="XAMPP Control Panel">
            </div>
        `
    },
    {
        category: "Themes & Basics",
        question: "Explain the components shown on the WordPress Dashboard & how to enable/disable comments on a page?",
        answer: `
            <ul>
                <li><strong>Updates:</strong> Core, theme, and plugin updates.</li>
                <li><strong>Posts:</strong> All Posts, Add New, Categories, and Tags (for SEO).</li>
                <li><strong>Media:</strong> Images, PDFs, and uploaded assets.</li>
                <li><strong>Pages:</strong> Static pages like Home, About, Contact.</li>
                <li><strong>Comments:</strong> Moderate, approve, reply, or delete visitor comments.</li>
                <li><strong>Appearance:</strong> Themes, Customize, Widgets, Menus, Theme File Editor.</li>
                <li><strong>Plugins:</strong> Install/activate extra features (sliders, forms, SEO).</li>
                <li><strong>Users:</strong> Manage user accounts, passwords, and roles.</li>
                <li><strong>Tools:</strong> Import/Export website data &amp; Site Health.</li>
                <li><strong>Settings:</strong> General, Writing, Reading, Discussion, Media, Permalinks, Privacy.</li>
            </ul>
            <p><strong>Enable/Disable Comment on a Page:</strong> Edit Page &rarr; Document/Page settings &rarr; Discussion &rarr; Check/Uncheck "Allow comments" &rarr; Update.</p>
        `
    },
    {
        category: "SEO & Menus",
        question: "Is it possible to SEO a WordPress site to rank on Google? How to create menu with submenu?",
        answer: `
            <p>Yes! WordPress has SEO-friendly URLs and structure, and plugins like <strong>Yoast SEO</strong> or <strong>Rank Math</strong> help optimize titles, meta descriptions, and XML sitemaps.</p>
            <p class="fw-bold text-danger">Create Menu with Submenu:</p>
            <ol>
                <li>Create pages via Pages &rarr; Add New.</li>
                <li>Go to Appearance &rarr; Menus &rarr; Create a Menu &rarr; Add pages &rarr; Check Display Location (Primary Menu).</li>
                <li>Drag submenu item slightly to the right below its parent item &rarr; Save Menu.</li>
                <li>To nest URLs like <code>/about/about1/</code>, set <strong>Page Attributes &rarr; Parent Page</strong> when editing the child page.</li>
            </ol>
        `
    },
    {
        category: "Setup & Elementor",
        question: "How to add reCAPTCHA in Elementor Pro, make Equal Box Height in Elementor, and remove footer from a specific page?",
        answer: `
            <p><strong>reCAPTCHA v2/v3 in Elementor Pro:</strong> Go to Elementor &rarr; Settings &rarr; Integrations &rarr; Google reCAPTCHA &rarr; Generate Site Key &amp; Secret Key from Google reCAPTCHA Admin Console for your domain &rarr; Paste keys &amp; Save.</p>
            <p><strong>Equal Box Height / Align Buttons:</strong> Use <em>Happy Addons</em> Equal Height setting, Flexbox container stretch, or custom CSS:</p>
            <div class="edit_image"><img src="images/media_wordpress.png" class="img-fluid" alt="Equal height CSS"></div>
            <p><strong>Links:</strong>
                <a href="https://www.youtube.com/watch?v=_hhr7rmBG_o" target="_blank">Equal Height Method 1</a> |
                <a href="https://www.youtube.com/watch?v=vwTnVAf6w88" target="_blank">Method 2</a> |
                <a href="https://www.youtube.com/watch?v=8k83E-cOApQ" target="_blank">Remove footer from specific page</a>
            </p>
        `
    },
    {
        category: "Development & Hooks",
        question: "What are hooks in WordPress? How to add Mobile Menu & Image Slider (Smart Slider 3) using free plugins?",
        answer: `
            <p class="fw-bold text-danger">Hooks in WordPress:</p>
            <p>Hooks allow developers to modify or extend WordPress behavior without editing core files:</p>
            <ul>
                <li><strong>Action Hooks (<code>add_action</code>):</strong> Insert custom code/functions at specific execution points (e.g., <code>wp_head</code>, <code>init</code>).</li>
                <li><strong>Filter Hooks (<code>add_filter</code>):</strong> Modify data/text before it is displayed or saved (e.g., modifying <code>the_content</code> or excerpt length).</li>
            </ul>
            <p class="fw-bold text-danger">Mobile Menu &amp; Slider Plugins:</p>
            <ul>
                <li>Mobile Menu: Install <strong>"Responsive Menu"</strong> plugin.</li>
                <li>Slider: Install <strong>"Smart Slider 3"</strong> &rarr; Create New Project &rarr; Customize slides &amp; paste shortcode. (<a href="https://www.youtube.com/watch?v=iwnOfeZivB8&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=16" target="_blank">YouTube Link</a>)</li>
            </ul>
        `
    },
    {
        category: "Pages & Posts",
        question: "Useful features of WordPress? How to switch Block Editor to Classic Editor & show Recent Posts with Thumbnails?",
        answer: `
            <p><strong>Key Features:</strong> Easy to install/upgrade, SEO-friendly, free themes/plugins, multilingual (70+ languages), full data ownership.</p>
            <p class="fw-bold text-danger">Block Editor to Classic Editor:</p>
            <p>Install &amp; activate <strong>"Classic Editor"</strong> plugin &rarr; Settings &rarr; Writing &rarr; Choose Classic Editor &rarr; Save.</p>
            <p class="fw-bold text-danger">Recent Posts with Thumbnails:</p>
            <p>Install plugin <strong>"Recent Posts Widget With Thumbnails"</strong> &rarr; Appearance &rarr; Widgets &rarr; Drag into Primary Sidebar. (<a href="https://www.youtube.com/watch?v=x6Z2_GMOFds" target="_blank">YouTube Link</a>)</p>
        `
    },
    {
        category: "Themes & Basics",
        question: "Why does WordPress use MySQL? How to add RSS Feed to show external news/content on your WordPress website?",
        answer: `
            <p><strong>Why MySQL:</strong> Open source, extremely fast, widely supported on affordable Linux hosting.</p>
            <p><strong>RSS Feed:</strong> Install plugin <strong>"RSS Feed Retriever"</strong> &rarr; Paste shortcode with target RSS URL:</p>
<pre class="code-block"><code>[wp_rss_retriever url="http://feeds.feedburner.com/TechCrunch/" items="10" excerpt="50" read_more="true" credits="true" new_window="true" thumbnail="200" cache="12 hours"]</code></pre>
        `
    },
    {
        category: "Database & Performance",
        question: "How many tables are there in WordPress by default? How to add Vertical News Scrolling & Testimonial Slider?",
        answer: `
            <p>By default, WordPress creates <strong>12 core tables</strong> (11-12 depending on version, with <code>wp_</code> prefix): <code>wp_commentmeta</code>, <code>wp_comments</code>, <code>wp_links</code>, <code>wp_options</code>, <code>wp_postmeta</code>, <code>wp_posts</code>, <code>wp_terms</code>, <code>wp_termmeta</code>, <code>wp_term_relationships</code>, <code>wp_term_taxonomy</code>, <code>wp_usermeta</code>, <code>wp_users</code>.</p>
            <ul>
                <li><strong>Vertical News Scrolling:</strong> Install <strong>"WP News and Scrolling Widgets"</strong> &rarr; Add News &rarr; Place Latest News Scrolling Widget.</li>
                <li><strong>Testimonial Slider:</strong> Install <strong>"Simple Testimonials Showcase"</strong> &rarr; Add Testimonials with Featured Image &rarr; Paste shortcode.</li>
            </ul>
        `
    },
    {
        category: "Database & Performance",
        question: "What is default prefix of WordPress tables? How to optimize/compress images (Smush) & fix MySQL shutdown unexpectedly?",
        answer: `
            <p>Default table prefix is <code>wp_</code>.</p>
            <p class="fw-bold text-danger">Optimize &amp; Compress Images:</p>
            <p>Install <strong>"Smush – Optimize, Compress and Lazy Load Images"</strong> &rarr; Enable Auto-Compression, Image Resize, and Lazy Load (Spinner/Fade-in).</p>
            <p class="fw-bold text-danger">MySQL shutdown unexpectedly in XAMPP:</p>
            <p><a href="https://www.youtube.com/watch?v=84IOtc05TuA" target="_blank">Follow this fix tutorial</a></p>
        `
    },
    {
        category: "Migration & Hosting",
        question: "In WordPress, objects are passed by value or reference? How to migrate WordPress from Localhost to Live Server (cPanel/hPanel)?",
        answer: `
            <p>In PHP 5+, objects are passed by object handle (effectively by reference), though older PHP 4 docs often noted pass-by-value behavior.</p>
            <p class="fw-bold text-danger">Migrate Localhost to Live Server:</p>
            <ol>
                <li>Zip your local project folder (<code>xampp/htdocs/wordpresstest</code>) and upload/extract into <code>public_html</code> in Hostinger/cPanel File Manager.</li>
                <li>Create a new MySQL Database &amp; User in hosting panel.</li>
                <li>Export local database (<code>.sql</code>) from <code>localhost/phpmyadmin</code>.</li>
                <li>Open the <code>.sql</code> file in VS Code &rarr; Press <strong>Ctrl+H</strong> &rarr; Replace all <code>http://localhost/wordpresstest</code> with your live domain <code>https://yourdomain.com</code>.</li>
                <li>Import the updated <code>.sql</code> file into hosting phpMyAdmin.</li>
                <li>Edit <code>wp-config.php</code> on the live server with the new live DB_NAME, DB_USER, and DB_PASSWORD.</li>
                <li>Log into <code>https://yourdomain.com/wp-admin</code> &rarr; Settings &rarr; Permalinks &rarr; Click <strong>Save Changes</strong> to flush rewrite rules.</li>
            </ol>
            <p>
                <a href="https://www.youtube.com/watch?v=E_3ljmegi9Q&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=23" target="_blank">cPanel Migration</a> |
                <a href="https://www.youtube.com/watch?v=2BkTU3Kv9B0" target="_blank">Hostinger hPanel Migration</a> |
                <a href="https://www.youtube.com/watch?v=3d_T0HlnMZQ" target="_blank">Fix mobile image sizing</a>
            </p>
            <p><strong>Hide/Show per screen using CSS classes:</strong> Add class <code>hideon_desktop</code> in Elementor Advanced &rarr; CSS Classes, and apply <code>@media screen and (max-width:768px) { .hideon_desktop { display: block; } }</code>.</p>
        `
    },
    {
        category: "Setup & Elementor",
        question: "How to call parent class constructor in PHP/WP? How to show Elementor popup on button click or hover?",
        answer: `
            <p>Call parent constructor in PHP using <code>parent::__construct($value);</code>.</p>
            <p><a href="https://www.youtube.com/watch?v=qHXVATDul24" target="_blank">Popup Tutorial 1</a> | <a href="https://www.youtube.com/watch?v=9eI84lhU7II" target="_blank">Popup on Hover</a> | <a href="https://element.how/elementor-hover-popup/" target="_blank">Documentation</a></p>
<pre class="code-block"><code>&lt;script&gt;
document.addEventListener('DOMContentLoaded', function () {
    let elements = document.querySelectorAll('.showpopup');
    let popupposts = ['15979'];
    elements.forEach(function (e, i) {
        e.addEventListener('mouseenter', function () {
            elementorProFrontend.modules.popup.showPopup({ id: popupposts[i] });
        });
    });
});
&lt;/script&gt;</code></pre>
        `
    },
    {
        category: "Plugins & Forms",
        question: "When is WordPress NOT suitable? How to show Contact Form 7 in a Popup & add Google reCAPTCHA v3?",
        answer: `
            <p><strong>Not recommended when:</strong> Building non-CMS custom web apps, complex custom-architected enterprise SaaS/e-commerce, or bespoke real-time systems requiring custom backend frameworks.</p>
            <p class="fw-bold text-danger">Contact Form 7 Popup:</p>
            <p>Install <strong>"WPB Popup for Contact Form 7"</strong> &rarr; Copy button shortcode &rarr; Paste on page. (<a href="https://www.youtube.com/watch?v=lyL8ZX_e24Q" target="_blank">YouTube Link</a>)</p>
            <p class="fw-bold text-danger">reCAPTCHA v3 Setup:</p>
            <p>Register domain at <a href="https://www.google.com/recaptcha" target="_blank">Google reCAPTCHA</a> (Score based v3) &rarr; Copy Site Key &amp; Secret Key &rarr; Contact &rarr; Integration &rarr; reCAPTCHA &rarr; Save. (<a href="https://www.youtube.com/watch?v=Dsf9ET5JKNc&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=31" target="_blank">YouTube Link</a>)</p>
        `
    },
    {
        category: "Plugins & Forms",
        question: "Is WordPress the best CMS? How to fix email not received (Easy WP SMTP) & add DatePicker in Contact Form 7?",
        answer: `
            <p>WordPress is the most popular and user-friendly CMS, while Drupal and Joomla are preferred for certain specialized enterprise/complex permissions setups.</p>
            <ul>
                <li><strong>Fix Emails (SMTP):</strong> Install <strong>"Easy WP SMTP"</strong> and configure SMTP credentials (<a href="https://www.youtube.com/watch?v=9TpNOdWl7PU" target="_blank">Tutorial</a>).</li>
                <li><strong>DatePicker:</strong> Install <strong>"WP Datepicker"</strong> &rarr; set class <code>.datepicker</code> &rarr; add <code>[text* text-17 class:datepicker]</code> inside Contact Form 7.</li>
            </ul>
        `
    },
    {
        category: "Security & Admin",
        question: "WordPress.com vs WordPress.org? How to increase Maximum Execution Time & add Google Translate?",
        answer: `
            <p><strong>WordPress.com vs .org:</strong> WordPress.com is hosted &amp; managed (more restricted on free/basic plans), while WordPress.org is self-hosted open-source giving 100% control over themes, plugins, and code.</p>
            <p><strong>Increase Max Execution Time:</strong> Open <code>xampp/php/php.ini</code> &rarr; set <code>max_execution_time = 600</code> &rarr; Restart Apache in XAMPP.</p>
            <p><strong>Google Translate:</strong> Install plugin <strong>"Translate WordPress with GTranslate"</strong> &rarr; Select widget look &amp; languages.</p>
        `
    },
    {
        category: "Database & Performance",
        question: "Explain Posts, Google Analytics, and how to add a Pre-loader in WordPress?",
        answer: `
            <p><strong>Posts:</strong> Blog entries listed in reverse chronological order. <strong>Google Analytics:</strong> Tracks visitor traffic, devices, and behavior via tracking code in <code>&lt;head&gt;</code> (<a href="https://www.youtube.com/watch?v=TGI9h8AtEpQ&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=38" target="_blank">Tutorial</a>).</p>
            <p><strong>Pre-loader:</strong> Install <strong>"Preloader"</strong> plugin &rarr; paste <code>&lt;div id="wptime-plugin-preloader"&gt;&lt;/div&gt;</code> right after <code>&lt;body&gt;</code> in <code>header.php</code>. (<a href="https://www.youtube.com/watch?v=L4xAXURPNRs&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=39" target="_blank">Tutorial</a>)</p>
        `
    },
    {
        category: "Pages & Posts",
        question: "Separate Page for Blog Posts, WordPress Permalink Settings, and changing author profile picture/name?",
        answer: `
            <ul>
                <li><strong>Separate Blog Page:</strong> Create a "Blog" page &rarr; Settings &rarr; Reading &rarr; Posts page: select "Blog".</li>
                <li><strong>Permalinks:</strong> Settings &rarr; Permalinks &rarr; Select <strong>Post name</strong> for clean SEO URLs like <code>/sample-post/</code> (<a href="https://www.youtube.com/watch?v=4x7LpDmj8iQ&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=11" target="_blank">Tutorial</a>).</li>
                <li><strong>Change Author Name:</strong> Users &rarr; Profile &rarr; Set Nickname &amp; "Display name publicly as" (<a href="https://www.youtube.com/watch?v=tKHVN40vTIM" target="_blank">Tutorial</a>).</li>
            </ul>
        `
    },
    {
        category: "Pages & Posts",
        question: "Difference between WordPress Posts and Pages? How to use Widgets, change Logo/Title & remove Sidebar?",
        answer: `
            <p><strong>Posts vs Pages:</strong> Posts are time-sensitive blog entries organized by Categories &amp; Tags; Pages are static timeless content (About, Contact, Privacy Policy).</p>
            <ul>
                <li><strong>Widgets:</strong> Appearance &rarr; Widgets &rarr; Drag blocks into Sidebar or Footer.</li>
                <li><strong>Logo &amp; Favicon:</strong> Appearance &rarr; Customize &rarr; Site Identity.</li>
                <li><strong>Remove Sidebar:</strong> Page settings &rarr; Sidebar: No Sidebar, or comment out <code>get_sidebar()</code> in theme template.</li>
            </ul>
        `
    },
    {
        category: "Development & Hooks",
        question: "What is the WordPress Loop? How to disable Automatic Updates?",
        answer: `
            <p><strong>The Loop:</strong> PHP code used by WordPress themes to fetch and display posts dynamically (<code>while (have_posts()) : the_post();</code>).</p>
            <p><strong>Disable Automatic Updates:</strong> Install <strong>"Easy Updates Manager"</strong> plugin (<a href="https://www.youtube.com/watch?v=bPlPdbvP3V4&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=41" target="_blank">Tutorial</a>).</p>
        `
    },
    {
        category: "Security & Admin",
        question: "How to disable comments globally and reset WordPress Admin Password from phpMyAdmin?",
        answer: `
            <p><strong>Disable Comments:</strong> Settings &rarr; Discussion &rarr; Uncheck "Allow people to submit comments", or use <strong>"Disable Comments"</strong> plugin.</p>
            <p class="fw-bold text-danger">Reset Password via phpMyAdmin:</p>
            <p>Open phpMyAdmin &rarr; Select database &rarr; <code>wp_users</code> &rarr; Edit admin row &rarr; Under <code>user_pass</code>, select function <strong>MD5</strong>, type new password &rarr; Click Go.</p>
        `
    },
    {
        category: "Security & Admin",
        question: "How to handle 'There has been a critical error on your website' & comment moderation?",
        answer: `
            <p><strong>Comment Moderation:</strong> Settings &rarr; Discussion &rarr; Check "Comment must be manually approved".</p>
            <p class="fw-bold text-danger">Debug Critical Error:</p>
            <p>Open <code>wp-config.php</code> in File Manager &rarr; Set <code>define('WP_DEBUG', true);</code> &rarr; Refresh website to see exact plugin/file path causing the error &rarr; Rename/delete the faulty plugin folder. (<a href="https://www.youtube.com/watch?v=cJmPI1Tplio" target="_blank">Tutorial</a>)</p>
        `
    },
    {
        category: "Security & Admin",
        question: "How to handle a hacked WordPress site? How to add Google Fonts & Social Share Buttons?",
        answer: `
            <ul>
                <li><strong>If Hacked:</strong> Install security plugin (Wordfence / WP Security), reinstall core WordPress, change all passwords &amp; salts, update all themes/plugins, check <code>wp_users</code> for unknown admins.</li>
                <li><strong>Social Share Buttons:</strong> Install <strong>"AddToAny Share Buttons"</strong>.</li>
                <li><strong>Google Fonts:</strong> Install <strong>"Easy Google Fonts"</strong> &rarr; Customize &rarr; Typography (<a href="https://www.youtube.com/watch?v=P0C0HVehAcY&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=47" target="_blank">Tutorial</a>).</li>
            </ul>
        `
    },
    {
        category: "Themes & Basics",
        question: "Difference between Categories and Tags? How to convert Category to Tag & edit Footer Copyright?",
        answer: `
            <ul>
                <li><strong>Categories vs Tags:</strong> Categories are broad hierarchical groupings (every post needs at least one); Tags are specific optional keywords describing post details.</li>
                <li><strong>Convert Category to Tag:</strong> Tools &rarr; Import &rarr; Install Categories and Tags Converter.</li>
                <li><strong>Footer Copyright:</strong> Customize &rarr; Footer Builder (in Astra) or Appearance &rarr; Theme File Editor &rarr; <code>footer.php</code> (<a href="https://www.youtube.com/watch?v=smyIaB-KNBQ" target="_blank">Tutorial</a>).</li>
            </ul>
        `
    },
    {
        category: "Development & Hooks",
        question: "How to create a Custom Theme & Custom Plugin in WordPress?",
        answer: `
            <p><strong>Custom Theme:</strong> Create a folder in <code>wp-content/themes/mytheme/</code> with required files: <code>style.css</code> (with Theme Name header), <code>index.php</code>, <code>functions.php</code>, <code>header.php</code>, and <code>footer.php</code>.</p>
            <p><strong>Custom Plugin:</strong> Create a PHP file inside <code>wp-content/plugins/my-plugin/my-plugin.php</code> with the plugin header comment and activate it from Plugins dashboard:</p>
<pre class="code-block"><code>&lt;?php
/**
 * Plugin Name: Social Sharing Buttons
 * Description: Add social sharing buttons to your website.
 * Version: 1.0
 * Author: Your Name
 */</code></pre>
            <p><strong>Elementor Pro:</strong> <a href="https://www.youtube.com/watch?v=JPoOzjoGBTk" target="_blank">Portfolio Widget</a> | <a href="https://www.youtube.com/watch?v=fqIWgXDbBIE" target="_blank">Loop Grid</a></p>
        `
    },
    {
        category: "Security & Admin",
        question: "How many User Roles does WordPress have? How to Add Users, Disable File Editor & Hide Login URL (wp-admin)?",
        answer: `
            <ul>
                <li><strong>User Roles:</strong> Administrator (full access), Editor, Author, Contributor, Subscriber.</li>
                <li><strong>Add User:</strong> Dashboard &rarr; Users &rarr; Add New (<a href="https://www.youtube.com/watch?v=9veM5sRyumU&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=62" target="_blank">Tutorial</a>).</li>
            </ul>
            <div class="edit_image"><img src="images/user_role.png" class="img-fluid" alt="WordPress User Roles"></div>
            <ul>
                <li><strong>Disable Theme/Plugin File Editor:</strong> Add <code>define('DISALLOW_FILE_EDIT', true);</code> in <code>wp-config.php</code>.</li>
                <li><strong>Change wp-admin Login URL:</strong> Install <strong>"WPS Hide Login"</strong> plugin &rarr; Settings &rarr; Change <code>/wp-admin</code> to a custom slug.</li>
            </ul>
        `
    },
    {
        category: "Setup & Elementor",
        question: "Elementor Widgets Guide: Map, Tabs, Carousel, Counter, Gallery, Call Now, Scroll Top, Breadcrumbs & WhatsApp Chat",
        answer: `
            <ul>
                <li><strong>Map:</strong> <a href="https://www.youtube.com/watch?v=Y5TKRIXIZGQ&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=54" target="_blank">Elementor Map</a></li>
                <li><strong>Image Carousel:</strong> <a href="https://www.youtube.com/watch?v=C_LBzjfylFg&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=57" target="_blank">Carousel</a> | <strong>Counter:</strong> <a href="https://www.youtube.com/watch?v=dW6xL2VcFCw&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=58" target="_blank">Counter</a> | <strong>Gallery:</strong> <a href="https://www.youtube.com/watch?v=RsNDQHLZV90&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=59" target="_blank">Gallery</a></li>
                <li><strong>Call Now Button:</strong> Plugin "Call Now Button" | <strong>WhatsApp:</strong> Plugin "Click to Chat – HoliThemes" (<a href="https://www.youtube.com/watch?v=Es4gpBkAY3I&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=68" target="_blank">Video</a>)</li>
                <li><strong>Scroll to Top:</strong> Plugin "WPFront Scroll Top" (<a href="https://www.youtube.com/watch?v=qbCK3WJp2_8&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=64" target="_blank">Video</a>)</li>
                <li><strong>Hide Breadcrumbs:</strong> CSS <code>display: none;</code> or Astra page settings (<a href="https://www.youtube.com/watch?v=P1HqD2v_4FA&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=66" target="_blank">Video</a>)</li>
            </ul>
        `
    },
    {
        category: "Migration & Hosting",
        question: "How to Redirect Non-WWW to WWW URL in WordPress (.htaccess)?",
        answer: `
            <p>Edit <code>.htaccess</code> in <code>public_html</code> (301 permanent redirect):</p>
<pre class="code-block"><code>RewriteEngine On
RewriteCond %{HTTP_HOST} ^example\.com [NC]
RewriteRule ^(.*)$ https://www.example.com/$1 [L,R=301]</code></pre>
            <p><a href="https://www.youtube.com/watch?v=HYlNkurn0mQ" target="_blank">YouTube Link 1</a> | <a href="https://www.youtube.com/watch?v=6AYzMXdGB4g&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=60" target="_blank">YouTube Link 2</a></p>
        `
    },
    {
        category: "Plugins & Forms",
        question: "How to Duplicate Page/Post, Create E-Commerce Website (WooCommerce), Conditional Menus & Fix Inner Section Issue?",
        answer: `
            <ul>
                <li><strong>Duplicate Page/Post:</strong> Install <strong>"Duplicate Page"</strong> plugin (<a href="https://www.youtube.com/watch?v=XTQvEQUbOKs&list=PLjVLYmrlmjGfC44WZSTvlsZFzxnQsysJb&index=74" target="_blank">Video</a>).</li>
                <li><strong>E-Commerce Website:</strong> Install <strong>WooCommerce</strong> plugin + Astra theme + Elementor.</li>
                <li><strong>Different Menu per Page:</strong> Install <strong>"Conditional Menus"</strong> plugin (<a href="https://www.youtube.com/watch?v=NDV1UmY8ZpM" target="_blank">Video</a>).</li>
                <li><strong>Fix Inner Section Missing in Elementor:</strong> Elementor &rarr; Settings &rarr; Features &rarr; Flexbox Container (use Containers instead of old inner-section, or toggle Inactive if needed).</li>
            </ul>
            <div class="edit_image"><img src="images/wp/inner_section_issue.png" class="img-fluid" alt="Inner section issue"></div>
        `
    },

    // ====== NEWLY ADDED IMPORTANT WORDPRESS DEVELOPER INTERVIEW QUESTIONS ======

    {
        category: "Development & Hooks",
        question: "What is a Child Theme in WordPress and why should we use it?",
        answer: `
            <p>A <strong>Child Theme</strong> inherits the design and functionality of a Parent Theme (like Astra) while allowing you to customize CSS/PHP safely.</p>
            <p><strong>Why use it?</strong> If you edit a Parent Theme directly, all your custom changes will be <strong>erased</strong> when the theme updates. A Child Theme keeps your modifications safe during parent theme updates.</p>
            <p>Minimum required files in <code>wp-content/themes/astra-child/</code>: <code>style.css</code> (with <code>Template: astra</code>) and <code>functions.php</code> (using <code>wp_enqueue_style()</code>).</p>
        `
    },
    {
        category: "Development & Hooks",
        question: "What is functions.php and how do you properly add CSS/JS in a WordPress theme?",
        answer: `
            <p><code>functions.php</code> acts like a plugin for your active theme — used to register menus, add theme support (<code>add_theme_support('post-thumbnails')</code>), create shortcodes, and enqueue styles/scripts.</p>
            <p>Never hardcode <code>&lt;link&gt;</code> or <code>&lt;script&gt;</code> tags directly in <code>header.php</code>; always use <code>wp_enqueue_style()</code> and <code>wp_enqueue_script()</code>:</p>
<pre class="code-block"><code>function my_theme_assets() {
    wp_enqueue_style('main-style', get_stylesheet_uri());
    wp_enqueue_script('custom-js', get_template_directory_uri() . '/js/app.js', array('jquery'), '1.0', true);
}
add_action('wp_enqueue_scripts', 'my_theme_assets');</code></pre>
        `
    },
    {
        category: "Development & Hooks",
        question: "What is a Shortcode in WordPress and how do you create a custom shortcode?",
        answer: `
            <p>A <strong>Shortcode</strong> is a small bracketed tag (like <code>[contact-form-7]</code>) that runs a PHP function and outputs dynamic content inside posts, pages, or widgets.</p>
<pre class="code-block"><code>function my_greeting_shortcode($atts) {
    return "&lt;h3&gt;Welcome to Stech!&lt;/h3&gt;";
}
add_shortcode('greet', 'my_greeting_shortcode');
// Usage in page/post: [greet]</code></pre>
        `
    },
    {
        category: "Development & Hooks",
        question: "Explain WordPress Template Hierarchy, Custom Post Types (CPT), and WordPress REST API (Headless WP).",
        answer: `
            <ul>
                <li><strong class="text-info">Template Hierarchy:</strong> Order WordPress checks for theme template files: e.g., Single Post looks for <code>single-{post-type}.php</code> &rarr; <code>single.php</code> &rarr; <code>singular.php</code> &rarr; <code>index.php</code>. Homepage uses <code>front-page.php</code> &rarr; <code>home.php</code> &rarr; <code>index.php</code>.</li>
                <li><strong class="text-info">Custom Post Types (CPT) &amp; ACF:</strong> Used to create custom content types besides Posts/Pages (e.g., Products, Movies, Portfolio) using <code>register_post_type()</code> or plugins like <strong>CPT UI + ACF (Advanced Custom Fields)</strong>.</li>
                <li><strong class="text-info">WordPress REST API (Headless WordPress):</strong> WordPress exposes JSON data out-of-the-box at <code>https://yoursite.com/wp-json/wp/v2/posts</code>, allowing you to use WordPress as a backend CMS with a <strong>React / Next.js</strong> frontend!</li>
            </ul>
        `
    }
];