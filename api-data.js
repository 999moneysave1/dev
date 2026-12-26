var PAGE_CONFIG = {
    title: "REST / RESTful API",
    subtitle: "Web Services, PHP & MySQL CRUD, Frontend Fetch, Auth & Best Practices",
    activeNav: "api.html"
};

var QA_DATA = [
    {
        category: "Basics",
        question: "What do we need web services and what does it mean?",
        answer: `
            <p>
                Web service is a system of softwares allowing different machines to intract with each other
                through network or it is a collections of protocols that helps exchanging informations
                between two devices or applications through any network such as internet, lan, wan, etc.
            </p>
            <p>
                It helps to transfer the data between web different devices availabe at different locations.
            </p>

            <h5 class="text-center text-info my-3">Difference Between Web Applications and Web Services</h5>
            <ul>
                <li>Web services is used to transfer the data between web applications but Web appliction is
                    software or application that user access over internet.</li>
                <li>Web services can be accessed by the code we have written in any backend language or any
                    platform. So, we don't require front-end to access the web service whereas Web
                    application can be accessed through we browser such as mozilla, firefox etc.</li>
                <li>Web service means the communications between computers but in Web application, we can
                    intract with other appliction. So, human interaction with other application.</li>
            </ul>
        `
    },
    {
        category: "Basics",
        question: "What is Rest/Restful API?",
        answer: `
            <p>API stands for Application Program Interface. It works as an interface
                that takes our request(written in any server-side programing languages such as php, java
                etc. ) and goes to the database and from there API/interface will return the response for our request in
                XML or json formate. json foramte is mostly used as it is lightweight and supported by all
                the programming languages.
            </p>
            <p>
                We know that front end programing languages such as react, angular etc can not connect
                to the database such as MySQL, mongoDB directly because they need a server-side programingl
                language such as php, java, python, c# etc, to connect and it is because server-side
                programing languages provide us API that works as an interface to send and receive the
                data from the database/server. API can be written in server-side programing languages only.
            </p>
            <p class="text-danger text-center fw-bold">Some of the examples where we use APIs in the websites</p>
            <ul>
                <li><span class="text-info fw-bold">login with facebook/gmail:</span> You might have seen the login option
                    with facebook/gmail as well where we have sign up options in many websites which actually
                    saves your time of creating the account and then login. we can directly use facebook/gmail username and password and then login
                    to that website without creating a new account in that website and this becomes possible
                    with the API because google and facebook provide free APIs to apply in the website that
                    saves the time of creating the account.</li>
                <li><span class="text-info fw-bold">MAP:</span> We use google map to show our address which is an example of api.</li>
                <li><span class="text-info fw-bold">SMS:</span> You might have seen that when we login or forget password, we get OTP
                    through SMS and this becomes possible with API.
                    The main compony takes API from third party such as 10000 messsages by paying Rs.2000 .
                    In this case, otp will be sent from the third party from where we have taken the api</li>
                <li><span class="text-info fw-bold">Payment Gateway</span></li>
                <li><span class="text-info fw-bold">Weather:</span> To apply different places users current whether in your website.</li>
                <li><span class="text-info fw-bold">Courier Shipping</span></li>
                <li><span class="text-info fw-bold">Email</span></li>
                <li><span class="text-info fw-bold">Booking</span></li>
                <li><span class="text-info fw-bold">Chatting:</span> Suppose you are chatting from your mobile and other
                    user is on desktop. Mobile is android base and desktop website is created on php language and api
                    is used to do the chatting.</li>
                <li><span class="text-info fw-bold">Video/images:</span> When we want that when we add any videos in
                    youtube, it should get updated on the website and this becomes possible with the API.</li>
                <li><span class="text-info fw-bold">Search:</span> we can use google search engine on our website and get
                    the result of search request result on your website by using google serach api.</li>
            </ul>

            <p class="fw-bold mt-3">Type of Web Api</p>
            <ul>
                <li><span class="text-info fw-bold">Open Api:</span> Google and facebook api and it is free</li>
                <li><span class="text-info fw-bold">Partern API:</span> SMS is an example of this and it is paid one</li>
                <li><span class="text-info fw-bold">Internal API:</span> For own purpose inside any compony that can be
                    accessed by compony mobiles and desktops</li>
            </ul>

            <p>Whenever we want to create API we use a term called web service API and it is necessary
                to use URL (in which we will have HTTP protocol) when we create API.
            </p>
            <p class="text-danger text-center fw-bold">We have four types of HTTP Protocol also known as web service APIs</p>
            <ul>
                <li><span class="text-info fw-bold">SOAP:</span> Mostly used</li>
                <li><span class="text-info fw-bold">XML-RPC:</span> very common and not secure</li>
                <li><span class="text-info fw-bold">JSON-RPC:</span> very common and not secure</li>
                <li><span class="text-info fw-bold">REST:</span> Mostly used and famous, REST API stands for
                    <b>Representational State Transfer</b> and it is most popular and used becuase it supports almost all the
                    formates such as JSON, XML, text, user-defined whereas SOAP supports XML only. It is
                    also known as restful api.
                    <br>
                    Rest api is very easy to use and you should have the knowledge of HTTP METHODS ONLY and
                    these methods are GET, PUT, POST, DELETE.
                </li>
            </ul>
            <p>When we create REST API, we also need some additional knowledge that we will use/pass
                when we will create rest api page.</p>
            <p>We should know about header information that we will pass when create api</p>
            <p class="text-danger text-center fw-bold">Some of importand header informations are as shown below:-</p>
            <ul>
                <li><code class="text-info">header('Content-Type:application/json');</code> application/json
                    means the type of the respose that we will get from the database, here we will get response of json formate.
                    This header is very importand to add and the rest is optional.</li>
                <li><code class="text-info">header('Acess-Control-Allow-Methods: PUT');</code> This tells that
                    we will use 'PUT' (update the data) and if you want to perform all the four methods then we will write as
                    shown below:-<br>
                    <code>header('Acess-Control-Allow-Methods: PUT, POST, GET, DELETE');</code></li>
                <li><code class="text-info">header('Acess-Control-Allow-Origin: *');</code> allow all the websites to use this website
                    API and if pass any website as shown below then only that website(www.google.com)
                    will be able to access the api.<br>
                    <code>header('Acess-Control-Allow-Origin: www.google.com');</code></li>
                <li><code class="text-info">header('Acess-Control-Allow-Headers: &lt;header-name&gt;');</code> We will pass header name such as Content-Type, Acess-Control-Allow-Methods or any
                    other header name as shown below:-<br>
                    <code>header('Acess-Control-Allow-Headers: Content-Type');</code><br>
                    <code>header('Acess-Control-Allow-Headers: Acess-Control-Allow-Methods');</code><br>
                    This will avoid hacking because hackers can not pass any header from their own wish and
                    only that header will run that we have passed. This is also optional.</li>
            </ul>
            <p class="text-primary">Please note that we have used only four headers, we do have other
                headers that we can use, we can get a list of all headers from wikipedia.org</p>
        `
    },
    {
        category: "Tools & Setup",
        question: "What is postman and what we should learn before creating restapi?",
        answer: `
            <p class="text-danger text-center fw-bold">postman and things to learn before creating restapi</p>
            <ul>
                <li><span class="text-info fw-bold">We need to install a third party tool to test the api called postman.</span>
                    First we need to download postman which is a tool and it is obslete now to test the api.
                    Link to download: <a href="https://www.postman.com/downloads/" target="_blank">Here is the link</a>
                </li>
            </ul>
            <p class="fw-bold mb-1">We should know following things before creating the restApi:</p>
            <ul>
                <li class="text-info">PHP &amp; MySQL</li>
                <li class="text-info">JavaScript &amp; jQuery</li>
                <li class="text-info">AJAX</li>
            </ul>
        `
    },
    {
        category: "PHP & MySQL",
        question: "How to connect the database in php?",
        answer: `
            <p>First of all we need to create any file name with php extenstion such as <code>config.php</code>. Inside
                this we will write code to connect the database and for that we will write code inside the
                php file as shown below in the image.</p>
            <div class="edit_image">
                <img src="images/RestApi/restapi_creat1.png" class="img-fluid" alt="PHP Database Connection">
            </div>
        `
    },
    {
        category: "PHP & MySQL",
        question: "How to create the database in phpmySql and read it?",
        answer: `
            <p class="text-danger text-center fw-bold">Way to create the database</p>
            <ul>
                <li class="text-info">Open XAMPP control panel and start Apache &amp; MySQL</li>
                <li class="text-info">Open http://localhost/phpmyadmin/</li>
                <li class="text-info">Click on New and enter the database name like "test"</li>
                <li class="text-info">Inside it write the table name like "students" and click on create, it will create the new table</li>
                <li class="text-info">Select id as the first one and click on A.I(Auto Increment)</li>
                <li class="text-info">Then take student_name, age and city as title.and take varchar, 255 and then click on go. It will create table</li>
                <li class="text-info">Now, to insert the data of the above title, click on insert and the enter the value for each title except id as it will auto increment.</li>
                <li class="text-info">Now, click on browser to see the inserted data.</li>
            </ul>
            <div class="edit_image mb-3">
                <img src="images/RestApi/database.png" class="img-fluid" alt="Database table structure">
            </div>

            <p class="text-danger text-center fw-bold">Way to connect the above database with PHP, follow the following steps</p>
            <ul>
                <li class="text-info">Make sure the folder is inside the htdocs</li>
                <li class="text-info">give any name to the file with php extension like "api-fetch-all.php"</li>
                <li class="text-info">Inside the above file write the code as shown below:</li>
            </ul>
            <div class="edit_image mb-3">
                <img src="images/RestApi/php_connection_code.png" class="img-fluid" alt="PHP connection code">
            </div>

<pre class="code-block"><code>&lt;?php

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$conn = mysqli_connect("localhost", "root", "", "test") or die("connection failed");

$sql = "SELECT * FROM students";

$result = mysqli_query($conn, $sql) or die("SQL query failed.");

if (mysqli_num_rows($result) &gt; 0) {
    $output = mysqli_fetch_all($result, MYSQLI_ASSOC);
    echo json_encode($output);
} else {
    echo json_encode(array('message' =&gt; 'No record found', 'status' =&gt; false));
}

?&gt;</code></pre>

            <ul>
                <li class="text-info">Now, go to the write path and give file name in which you have written above code as <code>http://localhost/php-rest-api/api-fetch-all.php</code></li>
            </ul>
            <div class="edit_image mb-3">
                <img src="images/RestApi/database-output.png" class="img-fluid" alt="Database JSON output">
            </div>

            <ul>
                <li><span class="text-info fw-bold">Now, we will test the api using postman:</span> We will open the postman tool and then choose the GET method and then enter the url as "http://localhost/php-rest-api/api-fetch-all.php" and then click on send. If it returns the json record, your api is successfully run.</li>
            </ul>
            <div class="edit_image">
                <img src="images/RestApi/post.png" class="img-fluid" alt="Postman GET request">
            </div>
        `
    },
    {
        category: "PHP & MySQL",
        question: "How to read single data like id in php?",
        answer: `
            <div class="edit_image mb-3">
                <img src="images/RestApi/single_api.png" class="img-fluid" alt="Single API code">
            </div>
            <p class="text-danger text-center">Way to check the info. via id in postman as can not be seen in the browser becuase we have not created any form yet.
                For this, we will pass Content-Type as application/json, in body we will pass json like <code>{"sid": 2}</code> to see the
                2nd id info, to see the third id info we need to pass <code>{"sid": 3}</code> by selecting raw and method should be post.
            </p>
            <div class="edit_image">
                <img src="images/RestApi/single_api_postman.png" class="img-fluid" alt="Single API Postman test">
            </div>
        `
    },
    {
        category: "PHP & MySQL",
        question: "How to insert the data into the database through RESTAPI or how to use POST method in restapi?",
        answer: `
            <div class="edit_image mb-3">
                <img src="images/RestApi/insert_explanation.png" class="img-fluid" alt="Insert explanation">
            </div>
            <div class="edit_image mb-3">
                <img src="images/RestApi/insert_postman.png" class="img-fluid" alt="Insert Postman">
            </div>
            <div class="edit_image">
                <img src="images/RestApi/insert_database.png" class="img-fluid" alt="Insert Database result">
            </div>
        `
    },
    {
        category: "PHP & MySQL",
        question: "How to update the data into the database through RESTAPI or how to use PUT method in restapi?",
        answer: `
            <div class="edit_image mb-3">
                <img src="images/RestApi/update_explanation.png" class="img-fluid" alt="Update explanation">
            </div>
            <div class="edit_image mb-3">
                <img src="images/RestApi/before_updating.png" class="img-fluid" alt="Before updating">
            </div>
            <div class="edit_image mb-3">
                <img src="images/RestApi/update_postman.png" class="img-fluid" alt="Update Postman">
            </div>
            <div class="edit_image">
                <img src="images/RestApi/after_updating.png" class="img-fluid" alt="After updating">
            </div>
        `
    },
    {
        category: "PHP & MySQL",
        question: "How to delete the data from the database through RESTAPI or how to use DELETE method in restapi?",
        answer: `
            <div class="edit_image mb-3">
                <img src="images/RestApi/delete_explanation.png" class="img-fluid" alt="Delete explanation">
            </div>
            <div class="edit_image mb-3">
                <img src="images/RestApi/before deleting.png" class="img-fluid" alt="Before deleting">
            </div>
            <div class="edit_image mb-3">
                <img src="images/RestApi/delete_postman.png" class="img-fluid" alt="Delete Postman">
            </div>
            <div class="edit_image">
                <img src="images/RestApi/after deleting.png" class="img-fluid" alt="After deleting">
            </div>
        `
    },
    {
        category: "PHP & MySQL",
        question: "How to search the data from the database through RESTAPI or how to use POST method in restapi to search the data?",
        answer: `
            <div class="edit_image mb-3">
                <img src="images/RestApi/search_post.png" class="img-fluid" alt="Search POST code">
            </div>
            <div class="edit_image">
                <img src="images/RestApi/search_post_postman.png" class="img-fluid" alt="Search POST Postman">
            </div>
        `
    },
    {
        category: "PHP & MySQL",
        question: "How to search the data from the database through RESTAPI using GET method?",
        answer: `
            <div class="edit_image mb-3">
                <img src="images/RestApi/search_get.png" class="img-fluid" alt="Search GET code">
            </div>
            <div class="edit_image">
                <img src="images/RestApi/search_get_postman.png" class="img-fluid" alt="Search GET Postman">
            </div>
        `
    },

    // ====== NEWLY ADDED FRONTEND & BACKEND API INTERVIEW QUESTIONS ======

    {
        category: "Backend & HTTP",
        question: "What are the most important HTTP Status Codes used in REST APIs?",
        answer: `
            <p>HTTP status codes tell the client (Frontend/Postman) whether the API request succeeded or failed, and why.</p>
            <div class="table-responsive">
                <table class="table table-bordered table-sm">
                    <thead class="table-dark">
                        <tr>
                            <th>Code</th>
                            <th>Meaning</th>
                            <th>When to Use</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>200 OK</strong></td><td>Success</td><td>GET, PUT, PATCH, or DELETE succeeded.</td></tr>
                        <tr><td><strong>201 Created</strong></td><td>Resource Created</td><td>POST request successfully created a new record.</td></tr>
                        <tr><td><strong>204 No Content</strong></td><td>Success (Empty Body)</td><td>DELETE succeeded and no response body is needed.</td></tr>
                        <tr><td><strong>400 Bad Request</strong></td><td>Client Error</td><td>Invalid JSON syntax or missing required fields.</td></tr>
                        <tr><td><strong>401 Unauthorized</strong></td><td>Not Authenticated</td><td>Missing, invalid, or expired Token / Login required.</td></tr>
                        <tr><td><strong>403 Forbidden</strong></td><td>Access Denied</td><td>User is logged in, but doesn't have permission (e.g., non-admin).</td></tr>
                        <tr><td><strong>404 Not Found</strong></td><td>Not Found</td><td>Requested API endpoint or ID does not exist.</td></tr>
                        <tr><td><strong>409 Conflict</strong></td><td>Duplicate/Conflict</td><td>Trying to register an email that already exists.</td></tr>
                        <tr><td><strong>422 Unprocessable Entity</strong></td><td>Validation Error</td><td>Data format is valid JSON, but field validation failed.</td></tr>
                        <tr><td><strong>429 Too Many Requests</strong></td><td>Rate Limited</td><td>User sent too many API requests in a short time.</td></tr>
                        <tr><td><strong>500 Internal Server Error</strong></td><td>Server Crash</td><td>Unhandled exception, database down, or PHP/Backend bug.</td></tr>
                    </tbody>
                </table>
            </div>
        `
    },
    {
        category: "Backend & HTTP",
        question: "What is the difference between PUT and PATCH HTTP methods?",
        answer: `
            <p>Both <code>PUT</code> and <code>PATCH</code> are used to update existing data, but they work differently:</p>
            <ul>
                <li><strong class="text-info">PUT (Full Update / Replace):</strong> Replaces the <strong>entire</strong> resource. You must send all fields of the record. If you omit a field, it might become <code>null</code> or reset to default.</li>
                <li><strong class="text-info">PATCH (Partial Update):</strong> Updates <strong>only the specific fields</strong> sent in the request body without affecting other fields.</li>
            </ul>
<pre class="code-block"><code>// PUT /api/students/2 (Send complete object)
{ "student_name": "Rahul", "age": 22, "city": "Delhi" }

// PATCH /api/students/2 (Send only changed field)
{ "city": "Mumbai" }</code></pre>
        `
    },
    {
        category: "Frontend",
        question: "How to call a REST API in Frontend JavaScript using fetch() (GET & POST with async/await)?",
        answer: `
            <p>In modern JavaScript (React, Vue, Vanilla JS), we use the built-in <code>fetch()</code> API or libraries like <strong>Axios</strong> with <code>async/await</code> and <code>try...catch</code>.</p>
            <p class="fw-bold text-info mb-1">1. GET Request Example:</p>
<pre class="code-block"><code>async function getStudents() {
    try {
        const response = await fetch("http://localhost/php-rest-api/api-fetch-all.php");
        if (!response.ok) {
            throw new Error("HTTP error! Status: " + response.status);
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Fetch error:", error);
    }
}</code></pre>
            <p class="fw-bold text-info mb-1 mt-3">2. POST Request Example (Sending JSON):</p>
<pre class="code-block"><code>async function createStudent(studentObj) {
    try {
        const response = await fetch("http://localhost/php-rest-api/api-insert.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(studentObj)
        });
        const result = await response.json();
        console.log(result);
    } catch (error) {
        console.error("Error:", error);
    }
}</code></pre>
        `
    },
    {
        category: "Frontend",
        question: "What is the difference between fetch() and Axios in Frontend?",
        answer: `
            <ul>
                <li><strong class="text-info">fetch():</strong> Built into modern browsers (no installation needed). You must manually call <code>response.json()</code> and manually check <code>if (!response.ok)</code> because <code>fetch</code> does not reject on 404 or 500 HTTP errors.</li>
                <li><strong class="text-info">Axios:</strong> Third-party NPM library (<code>npm install axios</code>). Automatically parses JSON, throws errors automatically on 4xx/5xx status codes, supports request/response interceptors (great for adding Auth tokens), and handles request timeouts easily.</li>
            </ul>
        `
    },
    {
        category: "Backend & Security",
        question: "What is CORS (Cross-Origin Resource Sharing) and what is a Preflight (OPTIONS) request?",
        answer: `
            <p><strong>CORS</strong> is a browser security mechanism. By default, browsers block a frontend app (e.g., React on <code>http://localhost:3000</code>) from calling an API on a different origin/port (e.g., PHP on <code>http://localhost:80</code>) unless the server explicitly allows it using response headers.</p>
            <p><strong>Preflight Request:</strong> Before sending complex requests (like <code>PUT</code>, <code>DELETE</code>, or JSON <code>POST</code> with custom headers like <code>Authorization</code>), the browser automatically sends an <code>OPTIONS</code> request first to check if the server permits the actual request.</p>
<pre class="code-block"><code>// Proper PHP CORS Handling (including Preflight OPTIONS)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}</code></pre>
        `
    },
    {
        category: "Backend & HTTP",
        question: "What are the different ways to pass data in an API request? (Path Params vs Query Params vs Body vs Headers)",
        answer: `
            <ul>
                <li><strong class="text-info">Path Parameters:</strong> Part of the URL path, used to identify a specific resource.<br>
                    Example: <code>GET /api/students/<strong>15</strong></code></li>
                <li><strong class="text-info">Query Parameters:</strong> Added after <code>?</code> in the URL, used for filtering, searching, sorting, and pagination.<br>
                    Example: <code>GET /api/students?<strong>city=Delhi&amp;page=2</strong></code></li>
                <li><strong class="text-info">Request Body:</strong> Used in <code>POST</code>, <code>PUT</code>, <code>PATCH</code> to send JSON or FormData payloads securely (not visible in URL).</li>
                <li><strong class="text-info">Headers:</strong> Used to send metadata like <code>Content-Type</code>, <code>Authorization: Bearer &lt;token&gt;</code>, or <code>Accept-Language</code>.</li>
            </ul>
        `
    },
    {
        category: "Backend & Security",
        question: "What is JWT (JSON Web Token) Authentication and how does it work in Frontend & Backend?",
        answer: `
            <p><strong>JWT</strong> is a compact, stateless token format used for secure API authentication. It consists of 3 parts separated by dots: <code>Header.Payload.Signature</code>.</p>
            <p class="fw-bold text-info mb-1">Flow:</p>
            <ol>
                <li>User submits login credentials (<code>POST /api/login</code>).</li>
                <li>Backend verifies password, generates a signed JWT using a secret key, and returns it to the frontend.</li>
                <li>Frontend stores the token (e.g., HttpOnly Cookie or Memory/LocalStorage) and sends it in every protected API request header:<br>
                    <code>Authorization: Bearer eyJhbGciOiJIUzI1NiIs...</code></li>
                <li>Backend verifies the signature and grants access without needing session storage in the database.</li>
            </ol>
        `
    },
    {
        category: "Backend & Security",
        question: "What is the difference between Authentication (401) and Authorization (403)?",
        answer: `
            <ul>
                <li><strong class="text-info">Authentication (Who are you?):</strong> Verifying user identity (Login via username/password, OTP, or JWT). If missing/invalid &rarr; Return <code>401 Unauthorized</code>.</li>
                <li><strong class="text-info">Authorization (What are you allowed to do?):</strong> Checking user roles/permissions after authentication (e.g., can a normal user delete another user's post?). If not allowed &rarr; Return <code>403 Forbidden</code>.</li>
            </ul>
        `
    },
    {
        category: "Backend & HTTP",
        question: "What is Idempotency and Statelessness in REST APIs?",
        answer: `
            <ul>
                <li><strong class="text-info">Statelessness:</strong> The server does not store client session state between requests. Every API request must contain all necessary info (like Auth token, parameters) to be processed independently. This makes APIs easy to scale.</li>
                <li><strong class="text-info">Idempotency:</strong> Making the exact same request multiple times produces the same result on the server as making it once.<br>
                    <strong>Idempotent methods:</strong> <code>GET</code>, <code>PUT</code>, <code>DELETE</code><br>
                    <strong>Non-Idempotent method:</strong> <code>POST</code> (calling POST 3 times creates 3 new records).</li>
            </ul>
        `
    },
    {
        category: "Backend & HTTP",
        question: "What is the difference between REST API and GraphQL?",
        answer: `
            <ul>
                <li><strong class="text-info">REST API:</strong> Uses multiple endpoints (e.g., <code>/users</code>, <code>/posts</code>). Server decides what data fields are returned, which can cause <strong>Over-fetching</strong> (getting extra unused fields) or <strong>Under-fetching</strong> (needing multiple API calls).</li>
                <li><strong class="text-info">GraphQL:</strong> Uses a single endpoint (usually <code>/graphql</code>). The frontend client specifies the exact fields it wants in a query, preventing over-fetching and under-fetching.</li>
            </ul>
        `
    },
    {
        category: "Backend & Security",
        question: "What are API Pagination and Rate Limiting?",
        answer: `
            <ul>
                <li><strong class="text-info">Pagination:</strong> Instead of returning 50,000 rows in one API call, we return chunks (e.g., 20 records per page).
                    <ul>
                        <li><em>Offset-based:</em> <code>?page=2&amp;limit=20</code> (Easy, uses SQL <code>LIMIT/OFFSET</code>).</li>
                        <li><em>Cursor-based:</em> <code>?after_id=100&amp;limit=20</code> (Much faster for large/real-time feeds).</li>
                    </ul>
                </li>
                <li><strong class="text-info">Rate Limiting:</strong> Restricting how many API requests a user/IP can make within a time window (e.g., 100 requests/minute) to prevent DDoS attacks, brute-force logins, and server overload. Returns <code>429 Too Many Requests</code>.</li>
            </ul>
        `
    },
    {
        category: "Backend & Security",
        question: "How do you secure a PHP REST API against SQL Injection? (Prepared Statements)",
        answer: `
            <p>Never concatenate user input directly into SQL queries like <code>"SELECT * FROM students WHERE id = $id"</code>. Always use <strong>Prepared Statements</strong> (MySQLi or PDO) so user input is treated strictly as data, not executable SQL code.</p>
<pre class="code-block"><code>// Secure MySQLi Prepared Statement in PHP
$stmt = $conn-&gt;prepare("SELECT id, student_name, age, city FROM students WHERE id = ?");
$stmt-&gt;bind_param("i", $student_id); // "i" = integer, "s" = string
$stmt-&gt;execute();
$result = $stmt-&gt;get_result();
$data = $result-&gt;fetch_all(MYSQLI_ASSOC);</code></pre>
        `
    },
    {
        category: "Frontend",
        question: "What is the difference between Polling, Webhooks, and WebSockets?",
        answer: `
            <ul>
                <li><strong class="text-info">Polling:</strong> Frontend keeps calling the API every few seconds (e.g., <code>setInterval</code>) to check for new data. Simple, but wastes bandwidth.</li>
                <li><strong class="text-info">Webhooks (Server-to-Server):</strong> An event-driven HTTP POST callback. When an event happens (e.g., Razorpay/Stripe payment succeeds), their server automatically calls your backend URL.</li>
                <li><strong class="text-info">WebSockets:</strong> A persistent two-way (full-duplex) connection between client and server. Best for real-time apps like Live Chat, Stock Tickers, and Multiplayer Games.</li>
            </ul>
        `
    }
];