var PAGE_CONFIG = {
    title: "PHP & MySQL Interview Q&A",
    subtitle: "Core PHP, Functions, Superglobals, Sessions/Cookies, MySQLi, PDO, OOPs & Security",
    activeNav: "php.html"
};

var QA_DATA = [
    {
        category: "Basics",
        question: "What is PHP? How to fix if MySQL is not working or giving unexpected error? Is PHP case-sensitive?",
        answer: `
            <p>
                In client-side scripting, HTML, CSS and JS load and run in the browser (e.g., JavaScript).<br>
                In server-side scripting, the client's request is processed on the server itself and then returns HTML to the client (e.g., PHP, .NET, Python, Ruby, Go).
            </p>
            <p>
                <strong>PHP</strong> stands for <strong>Hypertext Preprocessor</strong>, used to create dynamic websites where data comes from a database (such as CMS like WordPress, e-commerce sites, CRM, ERP, chatting systems, file storage).
            </p>
            <p><strong>Case Sensitivity:</strong> PHP variable names (<code>$name</code> vs <code>$Name</code>) are <strong>case-sensitive</strong>, while keywords/function names (<code>echo</code>, <code>ECHO</code>) are case-insensitive.</p>
            <p><strong>Software Requirements:</strong> Code editor, Web browser, and local server stack like XAMPP or WAMP.</p>
            <div class="edit_image"><img src="images/php_def.png" class="img-fluid" alt="PHP definition"></div>
            <div class="link"><a href="https://www.youtube.com/watch?v=84IOtc05TuA" target="_blank">How to fix MySQL unexpected error</a></div>
        `
    },
    {
        category: "Setup & Hosting",
        question: "How to run PHP code? (XAMPP / WAMP setup & checking form submission)",
        answer: `
            <p>To run PHP code we need: 1. PHP engine, 2. Database (MySQL / MariaDB), 3. Web Server (Apache). Installing <strong>XAMPP</strong> or <strong>WampServer</strong> bundles all three.</p>
            <ul>
                <li>Start <strong>Apache</strong> and <strong>MySQL</strong> in XAMPP Control Panel.</li>
                <li>Save PHP files inside <code>htdocs</code> folder (e.g., <code>D:\\xampp\\htdocs\\myproject\\index.php</code>).</li>
                <li>Run in browser via <code>http://localhost/myproject/index.php</code>.</li>
            </ul>
<pre class="code-block"><code>&lt;?php
if (isset($_POST['create'])) {
    echo 'User submitted.';
}
?&gt;</code></pre>
            <div class="link"><a href="https://www.sourcecodester.com/tags/business-website" target="_blank">PHP website source code link</a></div>
        `
    },
    {
        category: "Setup & Hosting",
        question: "How to create a database in phpMyAdmin and connect email in Hostinger?",
        answer: `
            <p>Open XAMPP Control Panel &rarr; Click <strong>Admin</strong> next to MySQL (opens <code>http://localhost/phpmyadmin/</code>) &rarr; Click <strong>New</strong> &rarr; Enter database name &rarr; Create.</p>
            <p><strong>Hostinger Email:</strong> Login to Hostinger &rarr; Emails &rarr; Create email &rarr; Check received mails via Webmail.</p>
            <div class="link"><a href="https://www.youtube.com/watch?v=k8RwLT04FK0" target="_blank">How to connect email to database</a></div>
        `
    },
    {
        category: "Setup & Hosting",
        question: "How to fix the issue of MySQL and Apache if they don't turn green in XAMPP?",
        answer: `
            <p>
                <strong>Apache Port Conflict:</strong> Click <strong>Config</strong> next to Apache in XAMPP &rarr; open <code>httpd.conf</code> &rarr; search for <code>Listen 80</code> and change port <code>80</code> to <code>8080</code> (also update <code>ServerName localhost:8080</code>) &rarr; Stop and Restart Apache. (Then access via <code>localhost:8080/...</code>).
            </p>
        `
    },
    {
        category: "Basics",
        question: "Structure of PHP, difference between echo and print, PHP variables, data types & comments?",
        answer: `
            <p>PHP files use the <code>.php</code> extension and PHP code goes inside <code>&lt;?php ... ?&gt;</code>.</p>
            <div class="edit_image"><img src="images/php_syntax.png" class="img-fluid" alt="PHP syntax"></div>
            <div class="edit_image"><img src="images/php/php_var.jpeg" class="img-fluid" alt="PHP variable rules"></div>
            <p><strong>echo vs print:</strong> Both display output, but <code>echo</code> can take multiple comma-separated arguments, has no return value, and is slightly faster than <code>print</code> (which returns 1).</p>
            <div class="edit_image"><img src="images/php_print_statement.png" class="img-fluid" alt="echo vs print"></div>
            <div class="edit_image"><img src="images/php_variables.png" class="img-fluid" alt="PHP variables"></div>
            <p><strong>Comments:</strong> Single-line <code>//</code> or <code>#</code>, Multi-line <code>/* ... */</code>.</p>
            <div class="edit_image"><img src="images/php_dataType.png" class="img-fluid" alt="PHP data types"></div>
        `
    },
    {
        category: "Arrays & Strings",
        question: "What are the array functions count() and sizeof() in PHP?",
        answer: `
            <p>Both <code>count()</code> and <code>sizeof()</code> return the total number of elements in an array (<code>sizeof()</code> is actually an alias of <code>count()</code>).</p>
<pre class="code-block"><code>&lt;?php
$fruits = ["Apple", "Banana", "Mango"];
echo count($fruits);  // 3
echo sizeof($fruits); // 3

// For multidimensional arrays, pass mode = 1 (COUNT_RECURSIVE)
$nested = [["a", "b"], ["c", "d"]];
echo count($nested, 1); // 6 (2 sub-arrays + 4 elements)
?&gt;</code></pre>
        `
    },
    {
        category: "Setup & Hosting",
        question: "How to upload PHP project on a live server (000webhost / Hostinger) and connect to the database?",
        answer: `
            <ol>
                <li>Upload your project files and folders into <code>public_html</code> via Hosting File Manager.</li>
                <li>Create a new MySQL Database &amp; User in Database Manager and import your local SQL tables.</li>
                <li>Update database credentials in <code>dbconnect.php</code> and constants in <code>config.php</code>:</li>
            </ol>
<pre class="code-block"><code>&lt;?php
// dbconnect.php
$servername = 'localhost';
$username = "id20787629_payment123";
$password = "YourPassword@123";
$db_name = "id20787629_payment";
$connection = mysqli_connect($servername, $username, $password, $db_name);

if (!$connection) {
    die("Connection failed: " . mysqli_connect_error());
}
echo "Successfully connected to the database";
?&gt;</code></pre>
<pre class="code-block"><code>&lt;?php
// payment_process.php
include 'dbconnect.php';

if (isset($_POST['payment_id'], $_POST['amount'], $_POST['name'], $_POST['className'], $_POST['subjectName'])) {
    $name = $_POST['name'];
    $amount = $_POST['amount'];
    $pay_id = $_POST['payment_id'];
    $className = $_POST['className'];
    $subjectName = $_POST['subjectName'];

    $sql = "INSERT INTO \`received\` (\`name\`, \`amount\`, \`pay_id\`, \`pay_status\`, \`date\`, \`className\`, \`subjectName\`)
            VALUES ('$name', '$amount', '$pay_id', 'Success', current_timestamp(), '$className', '$subjectName')";

    if (!mysqli_query($connection, $sql)) {
        echo "Error: " . mysqli_error($connection);
    }
    mysqli_close($connection);
}
?&gt;</code></pre>
        `
    },
    {
        category: "Database & MySQLi",
        question: "How to change data and image dynamically in PHP?",
        answer: `
            <div class="link">
                <a href="https://www.youtube.com/watch?v=ZFq7YkCwgjI" target="_blank">How to change data dynamically</a><br>
                <a href="https://www.youtube.com/watch?v=-lM-U8WK_Ko" target="_blank">How to change image dynamically</a>
            </div>
        `
    },
    {
        category: "Basics",
        question: "What is concatenation in PHP and which operator joins strings?",
        answer: `
            <p>We use the dot operator (<code>.</code>) to concatenate two strings or variables in PHP (and <code>.=</code> to append).</p>
            <div class="edit_image"><img src="images/php/dot_operator.png" class="img-fluid" alt="Dot concatenation operator"></div>
        `
    },
    {
        category: "Basics",
        question: "What is an operator and its types in PHP?",
        answer: `
            <p>Operators perform operations on operands: Arithmetic (<code>+ - * / %</code>), Comparison (<code>== === != &lt; &gt;</code>), Logical (<code>&amp;&amp; || !</code>), Assignment (<code>= += .=</code>), Ternary (<code>?:</code>), and Null Coalescing (<code>??</code>).</p>
            <div class="edit_image"><img src="images/php/types_opera.png" class="img-fluid" alt="PHP operators"></div>
        `
    },
    {
        category: "Control Flow",
        question: "What are conditional statements in PHP? (if, if-else, if-elseif, nested if-else)",
        answer: `
            <div class="edit_image"><img src="images/php/conditional_statement.png" class="img-fluid" alt="Conditional statements"></div>
        `
    },
    {
        category: "Arrays & Strings",
        question: "Define Array in PHP (Indexed, Associative & Multidimensional Arrays).",
        answer: `
            <div class="edit_image"><img src="images/php/array.png" class="img-fluid" alt="PHP Arrays"></div>
            <p class="mt-2">Array Audio Explanation:</p>
            <audio controls><source src="audio/arry_php.mpeg" type="audio/ogg"></audio>
        `
    },
    {
        category: "Functions",
        question: "Define functions and types of array functions in PHP?",
        answer: `
            <div class="edit_image"><img src="images/php/function.png" class="img-fluid" alt="PHP functions"></div>
        `
    },
    {
        category: "Functions",
        question: "Define user-defined function and voting eligibility example in PHP.",
        answer: `
            <div class="edit_image"><img src="images/php/use_def_func.png" class="img-fluid" alt="User defined function"></div>
        `
    },
    {
        category: "Control Flow",
        question: "What is a loop and its types in PHP? (while, do-while, for, foreach)",
        answer: `
            <div class="edit_image"><img src="images/php/loop.png" class="img-fluid" alt="PHP Loops"></div>
        `
    },
    {
        category: "Control Flow",
        question: "What are break and continue statements in PHP?",
        answer: `
            <div class="edit_image"><img src="images/php/beak_continue.png" class="img-fluid" alt="break and continue"></div>
        `
    },
    {
        category: "Control Flow",
        question: "What is switch case in PHP?",
        answer: `
            <div class="edit_image"><img src="images/php/switch.png" class="img-fluid" alt="Switch case"></div>
        `
    },
    {
        category: "Functions",
        question: "Define recursion in PHP (counting with recursive function).",
        answer: `
            <div class="edit_image"><img src="images/php/recursion.png" class="img-fluid" alt="Recursion in PHP"></div>
        `
    },
    {
        category: "Arrays & Strings",
        question: "How to convert string into array and array into string? Define explode() and implode().",
        answer: `
            <p><code>explode($delimiter, $string)</code> splits a string into an array. <code>implode($glue, $array)</code> joins array elements into a string.</p>
            <div class="edit_image"><img src="images/php/implode.png" class="img-fluid" alt="explode and implode"></div>
        `
    },
    {
        category: "Arrays & Strings",
        question: "Define PHP String methods: strtolower, strtoupper, lcfirst, ucfirst, ucwords, str_replace, strrev, substr, str_word_count, strlen, str_repeat.",
        answer: `
            <div class="edit_image"><img src="images/php/string_changing.png" class="img-fluid" alt="PHP string methods"></div>
        `
    },
    {
        category: "Functions",
        question: "Math functions in PHP: rand(), pow(), sqrt() (generating 4/6 digit OTP).",
        answer: `
            <div class="edit_image"><img src="images/php/MATH.png" class="img-fluid" alt="PHP math functions"></div>
        `
    },
    {
        category: "Functions",
        question: "Define date() and time() functions and how to change timezone in PHP.",
        answer: `
            <div class="edit_image"><img src="images/php/date.png" class="img-fluid" alt="PHP date and time"></div>
        `
    },
    {
        category: "Superglobals",
        question: "Define Superglobal variables in PHP: $_GET, $_POST, $_REQUEST, $_SERVER, $_COOKIE.",
        answer: `
            <ul>
                <li><code>$_GET</code>: Collects form/URL query parameters (visible in browser URL bar; best for search/filtering).</li>
                <li><code>$_POST</code>: Collects form body data securely (not shown in URL; best for passwords, login, inserts, file uploads).</li>
                <li><code>$_REQUEST</code>: Collects data from GET, POST, and COOKIE together.</li>
                <li><code>$_SERVER</code>: Holds headers, file paths, script location, request method (<code>$_SERVER['REQUEST_METHOD']</code>), and host details.</li>
                <li><code>$_COOKIE</code>: Reads cookies stored on the client's browser.</li>
            </ul>
            <div class="edit_image"><img src="images/php/global_variables.png" class="img-fluid" alt="PHP superglobals"></div>
        `
    },
    {
        category: "Superglobals",
        question: "Define $_COOKIE, $_SESSION, and $_FILES in PHP.",
        answer: `
            <p><strong>$_COOKIE:</strong> Stores small temporary data on the user's browser/machine.</p>
            <div class="edit_image"><img src="images/php/cookie.png" class="img-fluid" alt="PHP Cookie"></div>
            <div class="link"><a href="https://www.youtube.com/watch?v=QfKFijweO64" target="_blank">Cookie Video</a></div>

            <p class="mt-3"><strong>$_SESSION:</strong> Stores temporary user data on the <strong>server</strong> across pages (must call <code>session_start()</code> at the top).</p>
            <div class="edit_image"><img src="images/php/session.png" class="img-fluid" alt="PHP Session"></div>
            <div class="link"><a href="https://www.youtube.com/watch?v=NL20n0x0raI" target="_blank">Session Video</a></div>

            <h5 class="text-center bg-primary text-white py-2 rounded mt-3">USE OF $_FILES</h5>
            <p><code>$_FILES</code> handles file uploads (images, PDFs, docs) sent via HTML forms with <code>enctype="multipart/form-data"</code>.</p>
            <div class="edit_image"><img src="images/php/file_image.png" class="img-fluid" alt="PHP $_FILES"></div>
            <div class="link"><a href="https://www.youtube.com/watch?v=SASN00yQ20Y" target="_blank">$_FILES Video</a></div>
        `
    },
    {
        category: "Database & MySQLi",
        question: "Define PHP MySQLi Fetch Functions: mysqli_fetch_assoc(), mysqli_fetch_array(), mysqli_fetch_row(), mysqli_fetch_all(), mysqli_fetch_field().",
        answer: `
            <p>We use MySQLi Fetch Functions to retrieve rows returned by a <code>SELECT</code> SQL query:</p>
            <div class="edit_image"><img src="images/php/fetch_functions.png" class="img-fluid" alt="MySQLi Fetch Functions"></div>
            <div class="link"><a href="https://www.youtube.com/watch?v=aZOMGjTX6pM" target="_blank">MySQLi Fetch Video</a></div>
        `
    },

    // ====== NEWLY ADDED IMPORTANT PHP INTERVIEW QUESTIONS ======

    {
        category: "Basics",
        question: "What is the difference between include, require, include_once, and require_once in PHP?",
        answer: `
            <ul>
                <li><strong class="text-info">include:</strong> If the file is missing, PHP emits a <strong>Warning</strong> and continues executing the rest of the script (good for optional templates/footer).</li>
                <li><strong class="text-info">require:</strong> If the file is missing, PHP emits a <strong>Fatal Error</strong> and immediately stops execution (must use for <code>config.php</code> / database connection).</li>
                <li><strong class="text-info">include_once / require_once:</strong> Ensures the file is included only <strong>once</strong> per request, preventing "Cannot redeclare function/class" errors.</li>
            </ul>
        `
    },
    {
        category: "Basics",
        question: "What is the difference between isset(), empty(), and is_null() in PHP? And $var vs $$var?",
        answer: `
            <ul>
                <li><strong class="text-info">isset($x):</strong> Returns <code>true</code> if variable exists and is NOT <code>null</code> (returns <code>true</code> for <code>0</code>, <code>""</code>, <code>false</code>).</li>
                <li><strong class="text-info">empty($x):</strong> Returns <code>true</code> if variable doesn't exist OR has a falsy/empty value (<code>""</code>, <code>0</code>, <code>"0"</code>, <code>null</code>, <code>false</code>, <code>[]</code>).</li>
                <li><strong class="text-info">is_null($x):</strong> Returns <code>true</code> only if the variable's value is strictly <code>null</code>.</li>
                <li><strong class="text-info">$var vs $$var:</strong> <code>$var</code> is a normal variable; <code>$$var</code> is a <strong>variable variable</strong> (uses the value of <code>$var</code> as the name of another variable).</li>
            </ul>
<pre class="code-block"><code>$a = "hello";
$$a = "world"; // creates $hello = "world"
echo $hello;   // "world"</code></pre>
        `
    },
    {
        category: "Database & MySQLi",
        question: "What is the difference between MySQLi and PDO (PHP Data Objects)?",
        answer: `
            <ul>
                <li><strong class="text-info">MySQLi:</strong> Works ONLY with MySQL databases. Supports both procedural and object-oriented syntax.</li>
                <li><strong class="text-info">PDO:</strong> Object-oriented only, and works with <strong>12+ different databases</strong> (MySQL, PostgreSQL, SQLite, Oracle, SQL Server). Supports named parameters (<code>:email</code>) in prepared statements, making migrations much easier.</li>
            </ul>
        `
    },
    {
        category: "Security",
        question: "How do you prevent SQL Injection and XSS Attacks in PHP?",
        answer: `
            <ul>
                <li><strong class="text-info">Prevent SQL Injection (Prepared Statements):</strong> Never put raw <code>$_POST</code> variables inside SQL strings. Use Prepared Statements so SQL treats user input as pure data, never executable SQL.</li>
                <li><strong class="text-info">Prevent XSS (Cross-Site Scripting):</strong> Always escape output printed to HTML using <code>htmlspecialchars($input, ENT_QUOTES, 'UTF-8')</code>.</li>
            </ul>
<pre class="code-block"><code>// Secure Prepared Statement (MySQLi)
$stmt = $conn-&gt;prepare("SELECT id, name FROM users WHERE email = ?");
$stmt-&gt;bind_param("s", $_POST['email']);
$stmt-&gt;execute();
$result = $stmt-&gt;get_result();</code></pre>
        `
    },
    {
        category: "Security",
        question: "How should passwords be hashed and verified securely in PHP?",
        answer: `
            <p>Never store plain-text passwords or use outdated <code>md5()</code> / <code>sha1()</code> (they can be cracked via rainbow tables). Always use PHP's built-in <code>password_hash()</code> (uses Bcrypt/Argon2 with automatic random salt) and <code>password_verify()</code>.</p>
<pre class="code-block"><code>// On Registration:
$hashedPassword = password_hash($plainPassword, PASSWORD_DEFAULT);

// On Login:
if (password_verify($enteredPassword, $hashedPasswordFromDB)) {
    echo "Login Successful!";
}</code></pre>
        `
    },
    {
        category: "OOPs",
        question: "Explain PHP OOP Concepts: Class, Access Modifiers, Abstract Class, Interface, and Traits.",
        answer: `
            <ul>
                <li><strong class="text-info">Access Modifiers:</strong> <code>public</code> (accessible everywhere), <code>protected</code> (class + child classes), <code>private</code> (only inside the same class).</li>
                <li><strong class="text-info">Abstract Class:</strong> Can contain both implemented methods and abstract (empty) methods; cannot be instantiated directly; child class uses <code>extends</code>.</li>
                <li><strong class="text-info">Interface:</strong> Only declares method signatures (all public); a class can implement multiple interfaces using <code>implements</code>.</li>
                <li><strong class="text-info">Traits:</strong> PHP supports only single inheritance, so <strong>Traits</strong> (<code>trait Logger { ... }</code> + <code>use Logger;</code>) allow reusing methods across multiple unrelated classes.</li>
            </ul>
        `
    },
    {
        category: "Basics",
        question: "What is Composer, json_encode()/json_decode(), and key PHP 8+ features?",
        answer: `
            <ul>
                <li><strong class="text-info">Composer:</strong> Dependency manager for PHP (like <code>npm</code> for JS). Packages are tracked in <code>composer.json</code> and installed into <code>vendor/</code>.</li>
                <li><strong class="text-info">JSON in PHP:</strong> <code>json_encode($array)</code> converts PHP array/object to JSON string; <code>json_decode($json, true)</code> converts JSON back to associative array.</li>
                <li><strong class="text-info">PHP 8+ Features:</strong> <code>match</code> expression, Named Arguments, Union Types (<code>int|string</code>), Nullsafe operator (<code>$user?-&gt;getProfile()?-&gt;city</code>), and Constructor Property Promotion.</li>
            </ul>
        `
    }
];