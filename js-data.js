var PAGE_CONFIG = {
    title: "JavaScript Interview Q&A",
    subtitle: "Core JS, ES6+, Async/Promises, DOM, Closures, OOPs & Coding Problems",
    activeNav: "JavaScript.html"
};

var QA_DATA = [
    {
        category: "Async & Workers",
        question: "Web Worker and web socket? How to see js code result on the terminal after saving the file?",
        answer: `
            <p>
                We have workers in JavaScript and there are three sections of workers:
                Web Worker, Web Socket and Service Worker.
                These are scripts that run in the background without interfering with the UI.
                They run in a separate thread from the main browser thread which helps improve application performance.
            </p>
            <h5>DIFFERENCES</h5>
            <p>
                Web workers and web sockets interact differently: service workers have no DOM access because they run in a worker context.
                WebSockets allow real-time two-way communication between client and server, and events received in main thread can manipulate the DOM.
            </p>
            <h5>WEB WORKER</h5>
            <p>
                HTML parser parses HTML line by line and script execution can block the UI for heavy tasks. To overcome this blocking nature,
                Web Workers run scripts in a background thread so complex operations don't freeze the UI.
            </p>
            <ul>
                <li>Create worker object: <code>var workerObj = new Worker('workerFileName.js');</code></li>
                <li><code>onmessage</code> to receive messages, <code>postMessage()</code> to send data.</li>
                <li><strong>Advantages:</strong> Helps in complex computing, does not block UI, optimizes performance.</li>
                <li><strong>Disadvantages:</strong> Does not have access to <code>window</code>, <code>document</code>, or parent object.</li>
            </ul>
            <h5>Steps to Run JavaScript with Nodemon in VS Code</h5>
            <ul>
                <li>Create <code>app.js</code> and write JS code (e.g., <code>console.log("Output");</code>).</li>
                <li>Open terminal in VS Code (<strong>Ctrl + &#96;</strong>).</li>
                <li>Install nodemon globally (once): <code>npm install -g nodemon</code></li>
                <li>Run file: <code>nodemon app.js</code> — output updates automatically on save.</li>
            </ul>
            <h5>Run JavaScript without Node.js (VS Code Extension)</h5>
            <ul>
                <li>Install <strong>Code Runner</strong> extension in VS Code.</li>
                <li>Right-click in <code>app.js</code> &rarr; <strong>Run Code</strong> (or <strong>Ctrl + Alt + N</strong>).</li>
            </ul>
        `
    },
    {
        category: "Basics",
        question: "Define JavaScript? Who developed JavaScript, and what was the first name of JavaScript? What is argument object? How can you get the type & total number of arguments passed to a function?",
        answer: `
            <p>
                JavaScript is a scripting language. It is an object-based, lightweight, cross-platform interpreted/JIT-compiled language used for both client-side and server-side (Node.js) development.
                The JavaScript engine embedded in the browser (like V8 in Chrome, SpiderMonkey in Firefox) executes JavaScript code.
            </p>
            <p>
                JavaScript was developed by <strong>Brendan Eich</strong> at Netscape in September 1995 in just 10 days.
                Initially it was called <strong>Mocha</strong>, then <strong>LiveScript</strong>, and finally <strong>JavaScript</strong>.
            </p>
            <p>The <code>arguments</code> object in JavaScript is an array-like object representing arguments passed to a normal function.</p>
<pre class="code-block"><code>function abc(a) {
    console.log(typeof(a));
}
abc();    // undefined
abc(1);   // number
abc("1"); // string

// Total number of arguments:
function countArgs() {
    console.log(arguments.length); // 4
}
countArgs(1, 2, 3, 4);</code></pre>
        `
    },
    {
        category: "Basics",
        question: "What are the features of JavaScript? Or What are the advantages of JavaScript over other web technologies?",
        answer: `
            <ul>
                <li>Open-source &amp; supported by all modern browsers.</li>
                <li>Object-based and supports functional &amp; OOP paradigms.</li>
                <li>Interpreted / JIT-compiled language — fast execution without separate compilation step.</li>
                <li>Seamless integration with front-end &amp; back-end technologies (Node.js).</li>
                <li>Lightweight and ideal for network-based applications.</li>
                <li>Massive ecosystem of frameworks and libraries (React, Angular, Vue, Express).</li>
                <li>Cross-platform compatible (Web, Mobile with React Native, Desktop with Electron).</li>
                <li>Client-side validation without reloading the web page.</li>
            </ul>
        `
    },
    {
        category: "Objects & Arrays",
        question: "Shallow copy and Deep copy (Object copy)? How to clone an object?",
        answer: `
            <p>
                Whenever we assign one object to another like <code>let user = obj</code>, it copies the <strong>memory reference</strong>, not the actual data. Changing <code>user.name</code> also changes <code>obj.name</code>. To avoid this, we use Shallow Copy or Deep Copy.
            </p>
<pre class="code-block"><code>let obj = { name: "sarfraz" };
let user = obj;
user.name = "bruce";
console.log(obj.name); // "bruce" (reference copied!)</code></pre>
            <div class="edit_image">
                <img src="images/shallow.png" class="img-fluid" alt="Shallow copy">
            </div>
            <ul>
                <li><strong>Shallow Copy (copies top-level properties only):</strong>
                    1. <code>Object.assign({}, obj)</code><br>
                    2. Spread operator: <code>let user = { ...obj };</code>
                </li>
                <li><strong>Deep Copy (copies nested objects as well):</strong>
                    Using <code>JSON.parse(JSON.stringify(obj))</code> or Lodash <code>_.cloneDeep(obj)</code> (or modern built-in <code>structuredClone(obj)</code>).
                    Note: <code>JSON.parse(JSON.stringify())</code> does not preserve functions or <code>Date</code> objects properly.
                </li>
            </ul>
<pre class="code-block"><code>let obj = {
    name: "sarfraz",
    address: { city: "Noida", state: "UP" }
};
let user = JSON.parse(JSON.stringify(obj));
user.address.city = "Gurgaon";
console.log(obj.address.city);  // "Noida"
console.log(user.address.city); // "Gurgaon"</code></pre>
            <div class="edit_image"><img src="images/deep_copy.png" class="img-fluid" alt="Deep copy"></div>
            <div class="edit_image"><img src="images/deep_copy2.png" class="img-fluid" alt="Deep copy 2"></div>
            <div class="edit_image"><img src="images/deep_copy3.png" class="img-fluid" alt="Deep copy limitations"></div>
            <div class="edit_image"><img src="images/lodah.png" class="img-fluid" alt="Lodash cloneDeep"></div>
            <div class="link">
                <a href="https://www.youtube.com/watch?v=mk7RpyHMUrU" target="_blank">For more details</a> |
                <a href="https://www.youtube.com/watch?v=jTLuhEHwHms" target="_blank">Copy snippet</a> |
                <a href="https://codingartistweb.com/2022/03/copy-to-clipboard-from-input-element-html-css-javascript/" target="_blank">Copy to clipboard</a>
            </div>
        `
    },
    {
        category: "Objects & Arrays",
        question: "Can we use const or let to define an object to get the properties with values?",
        answer: `
            <p>Yes! Even with <code>const</code>, you can read and modify properties inside the object (you just cannot reassign the object variable itself).</p>
<pre class="code-block"><code>const obj = { name: "sarfraz", age: 25 };
console.log(obj.name); // sarfraz
for (let key in obj) {
    console.log(key + " : " + obj[key]);
}</code></pre>
        `
    },
    {
        category: "Basics",
        question: "List some of the disadvantages of JavaScript. Is JavaScript case-sensitive?",
        answer: `
            <ul>
                <li>Single-threaded in nature (no built-in multi-threading without Web Workers).</li>
                <li>Client-side code is visible to everyone (DevTools / View Source), so sensitive logic must stay on the server.</li>
                <li>Runtime errors can halt script execution if not handled with <code>try...catch</code>.</li>
                <li>Browser compatibility nuances can occasionally behave differently across engines.</li>
                <li><strong>Yes, JavaScript is strictly case-sensitive</strong> (<code>myVar</code> and <code>myvar</code> are different).</li>
            </ul>
        `
    },
    {
        category: "Objects & Arrays",
        question: "How do you create an object and read/write its properties in JavaScript?",
        answer: `
            <p><strong>Ways to create an object:</strong></p>
            <ul>
                <li>Using Object literal: <code>const obj = { name: "Sarfraz" };</code></li>
                <li>Using <code>Object.create()</code> method</li>
                <li>Using Constructor function or ES6 <code>class</code></li>
            </ul>
            <p><strong>Reading/Writing properties:</strong> Use dot notation (<code>object.firstName</code>) or bracket notation (<code>object["first-name"]</code> — required when property has spaces/special characters or is stored in a variable).</p>
        `
    },
    {
        category: "Objects & Arrays",
        question: "String, Math, Number, Date and Array Methods and How to create & read an Array in JavaScript?",
        answer: `
            <div class="edit_image"><img src="images/sring_method.png" class="img-fluid" alt="String methods"></div>
            <div class="edit_image"><img src="images/Number_Math.png" class="img-fluid" alt="Number and Math methods"></div>
            <div class="edit_image"><img src="images/date_mathod.png" class="img-fluid" alt="Date methods"></div>
            <p>
                An array is a collection of elements/values stored under one variable name.
                Declare via bracket literal <code>let arr = [1, "sarfraz", 25];</code> or <code>new Array(...)</code>.
            </p>
            <div class="edit_image"><img src="images/array_method1.png" class="img-fluid" alt="Array methods 1"></div>
            <p><strong>some, every, find and filter:</strong></p>
            <ul>
                <li><code>some()</code> returns <code>true</code> if at least one element passes the test.</li>
                <li><code>every()</code> returns <code>true</code> if ALL elements pass the test.</li>
                <li><code>find()</code> returns the first element that passes; <code>findIndex()</code> returns its index.</li>
                <li><code>filter()</code> returns a new array of all elements that pass the condition.</li>
            </ul>
            <div class="edit_image"><img src="images/array_method2.png" class="img-fluid" alt="Array methods 2"></div>
        `
    },
    {
        category: "Loops & Functions",
        question: "Define all loops, generator, iterator. Difference between for..in and for..of? forEach vs map? map vs filter vs reduce?",
        answer: `
            <div class="edit_image"><img src="images/loop_all.png" class="img-fluid" alt="All loops"></div>
            <div class="link">
                <a href="https://www.youtube.com/watch?v=HIJy_Q1bPdg&t=58s" target="_blank">for..of vs for..in video</a> |
                <a href="https://www.youtube.com/watch?v=H9yDOwzch5s&t=30s" target="_blank">forEach vs map video</a> |
                <a href="https://www.youtube.com/watch?v=ZeO8ntfzK98&t=1s" target="_blank">forEach, filter, reduce &amp; map</a>
            </div>
            <h5 class="text-center bg-primary text-white py-2 rounded mt-3">Difference between for..in and for..of loop</h5>
            <div class="edit_image"><img src="images/js/forIn_forOf.png" class="img-fluid" alt="for..in vs for..of"></div>
            <h5 class="text-center bg-primary text-white py-2 rounded mt-3">Difference Among filter / map / reduce / forEach</h5>
            <div class="edit_image"><img src="images/js/filterVsmapVsReduce.png" class="img-fluid" alt="filter vs map vs reduce"></div>
        `
    },
    {
        category: "Loops & Functions",
        question: "Name the types of functions. Define named and anonymous function. Can we assign/pass an anonymous function?",
        answer: `
            <div class="edit_image"><img src="images/types_of_function.png" class="img-fluid" alt="Types of functions"></div>
            <p>Yes, functions are first-class citizens in JavaScript: you can assign an anonymous function to a variable AND pass it as an argument (callback) to another function.</p>
        `
    },
    {
        category: "Scope & Closures",
        question: "What is the ‘this’ keyword in JavaScript?",
        answer: `
            <div class="edit_image"><img src="images/this_keyword.png" class="img-fluid" alt="this keyword"></div>
        `
    },
    {
        category: "Scope & Closures",
        question: "What are the scopes of a variable in JavaScript and scope chain? (Global vs Local precedence & Lexical Scope)",
        answer: `
            <div class="edit_image"><img src="images/scope.png" class="img-fluid" alt="Scopes in JS"></div>
        `
    },
    {
        category: "Scope & Closures",
        question: "Define lexical scope? Difference between normal/regular function and arrow function?",
        answer: `
            <p>
                Lexical scope means a function's scope is determined by where it is defined in the source code (inner functions have access to outer function variables).
                Arrow functions do not have their own <code>this</code> keyword — they inherit <code>this</code> from their surrounding lexical scope.
            </p>
<pre class="code-block"><code>let obj = {
    name: ["sarfraz", "john"],
    age: 25,
    getName: function () {
        // Normal function inside map loses 'this.age'
        // Arrow function inherits 'this' from getName:
        this.name.map((item) =&gt; {
            console.log(item + " : " + this.age);
        });
    }
};
obj.getName();</code></pre>
            <div class="edit_image"><img src="images/js/lexical_scope.png" class="img-fluid" alt="Lexical scope"></div>
            <div class="edit_image">
                <audio controls><source src="audio/lexicalScope.mp3" type="audio/mpeg"></audio>
            </div>
            <div class="link">
                <a href="https://youtube.com/shorts/7jvlHB47J8M?si=MKT2kjNIBalkYS4z" target="_blank">Lexical Scope Short</a>
            </div>
            <h5 class="text-center bg-primary text-white py-2 rounded mt-3">Difference between normal/regular function and arrow function</h5>
            <div class="edit_image"><img src="images/js/normalFnVsarrowFn.png" class="img-fluid" alt="Normal vs Arrow function"></div>
        `
    },
    {
        category: "Async & Workers",
        question: "Define callback in JavaScript?",
        answer: `
            <p>
                A callback function is a function passed as an argument to another function (Higher-Order Function), to be executed later.
                Callbacks are not asynchronous by nature, but they are commonly used for asynchronous operations like timers, events, and API calls.
            </p>
            <div class="edit_image"><img src="images/js/whyCallbac_notAsync.png" class="img-fluid" alt="Why callback not async"></div>
            <div class="edit_image"><img src="images/call_back.png" class="img-fluid" alt="Callback example"></div>
        `
    },
    {
        category: "Scope & Closures",
        question: "Define Closure.",
        answer: `
            <div class="edit_image"><img src="images/closure.png" class="img-fluid" alt="Closure in JS"></div>
        `
    },
    {
        category: "Basics",
        question: "What are some of the built-in methods in JavaScript?",
        answer: `
            <ul>
                <li><code>Date()</code> – Returns the present date and time</li>
                <li><code>concat()</code> – Joins two strings/arrays and returns a new one</li>
                <li><code>push()</code> / <code>pop()</code> – Adds/removes element at the end of an array</li>
                <li><code>Math.round()</code> – Rounds value to nearest integer</li>
                <li><code>charAt()</code> – Returns character at specified index</li>
                <li><code>forEach()</code> – Calls a function for each array element</li>
                <li><code>indexOf()</code> – Returns first index of specified value</li>
                <li><code>reverse()</code> / <code>sort()</code> – Reverses or sorts array elements</li>
                <li><code>toString()</code> – Converts value to string</li>
            </ul>
        `
    },
    {
        category: "Basics",
        question: "Naming convention in JavaScript?",
        answer: `
            <div class="edit_image"><img src="images/naming_convention.png" class="img-fluid" alt="Naming convention"></div>
        `
    },
    {
        category: "Basics",
        question: "Define operator and typeof operator. How does typeof work?",
        answer: `
            <p>An operator is a symbol that performs an operation on operands (<code>+</code>, <code>-</code>, <code>*</code>, <code>**</code>, <code>/</code>, <code>%</code>, <code>++</code>, <code>--</code>). The <code>typeof</code> operator returns a string indicating the data type of a value.</p>
<pre class="code-block"><code>console.log(typeof [1, 2, 3]);     // "object"
console.log(typeof { name: "a" }); // "object"
console.log(typeof undefined);     // "undefined"
console.log(typeof null);          // "object" (famous JS quirk)
console.log(typeof true);          // "boolean"
console.log(typeof 3.14);          // "number"
console.log(typeof NaN);           // "number"
console.log(typeof function(){});  // "function"</code></pre>
        `
    },
    {
        category: "Browser & Storage",
        question: "How to read, delete, change Cookies, LocalStorage and SessionStorage? Differences among them.",
        answer: `
            <div class="edit_image"><img src="images/cooky.png" class="img-fluid" alt="Cookies"></div>
            <div class="edit_image"><img src="images/cooky_delete.png" class="img-fluid" alt="Delete cookies"></div>
            <p>
                <strong>Local Storage vs Session Storage vs Cookies:</strong><br>
                - <strong>LocalStorage:</strong> Stores up to ~5MB locally in browser, never expires automatically, NOT sent to server with HTTP requests.<br>
                - <strong>SessionStorage:</strong> Same methods (<code>setItem</code>, <code>getItem</code>, <code>removeItem</code>, <code>clear</code>), but clears when the browser tab closes.<br>
                - <strong>Cookies:</strong> Small (~4KB), sent with every HTTP request to the server, can have an expiration date. Always encode special characters with <code>encodeURIComponent()</code>.
            </p>
            <div class="edit_image"><img src="images/local_storage.png" class="img-fluid" alt="Local storage"></div>
            <div class="link">
                <a href="https://www.youtube.com/watch?v=WCVUyVQopAE" target="_blank">Cookies video</a> |
                <a href="https://www.youtube.com/watch?v=4Ev4i2iWngc" target="_blank">Easiest way to add cookies</a>
            </div>
        `
    },
    {
        category: "Browser & Storage",
        question: "How to redirect a URL using JavaScript or print a web page?",
        answer: `
<pre class="code-block"><code>// Redirect URL
window.location = "https://www.google.com";
window.location.href = "home.html";

// Print current page
window.print();</code></pre>
        `
    },
    {
        category: "Basics",
        question: "How to handle exceptions in JavaScript? (try, catch, finally, throw & onError)",
        answer: `
            <p>
                An exception is an unexpected error that occurs during code execution. We use <code>try</code>, <code>catch</code>, <code>finally</code>, and <code>throw</code> to handle runtime errors gracefully (commonly when parsing JSON or calling APIs). Note: <code>try...catch</code> catches runtime errors, not parse-time syntax errors, and for async callbacks like <code>setTimeout</code>, <code>try...catch</code> must be inside the callback.
            </p>
            <div class="edit_image"><img src="images/try_catch_use.png" class="img-fluid" alt="try catch use"></div>
            <div class="edit_image"><img src="images/try_catch.png" class="img-fluid" alt="try catch"></div>
            <div class="edit_image"><img src="images/onError event handler.png" class="img-fluid" alt="onError handler"></div>
            <div class="edit_image"><img src="images/ErrorExample.png" class="img-fluid" alt="Error example"></div>
            <div class="edit_image"><img src="images/js/exception.png" class="img-fluid" alt="Exception handling"></div>
            <div class="link">
                <a href="https://www.freecodecamp.org/news/type-error-vs-reference-error-javascript/" target="_blank">TypeError vs ReferenceError</a> |
                <a href="https://www.youtube.com/watch?v=oqyi4YDKRvk" target="_blank">Exception handling video</a>
            </div>
        `
    },
    {
        category: "Scope & Closures",
        question: "Difference among var, let and const. How to declare variable in JavaScript?",
        answer: `
            <p>There are three ways to declare variables in JavaScript: <code>var</code>, <code>let</code> and <code>const</code>. <code>let</code> and <code>const</code> were introduced in ES6 with block scoping.</p>
            <div class="edit_image"><img src="images/difference_let_var_const.png" class="img-fluid" alt="var vs let vs const"></div>
        `
    },
    {
        category: "Basics",
        question: "Define strict mode and its characteristics in JavaScript.",
        answer: `
            <div class="edit_image"><img src="images/srtrict mode.png" class="img-fluid" alt="Strict mode"></div>
        `
    },
    {
        category: "Scope & Closures",
        question: "Define shadowing variable?",
        answer: `
            <p>Variable shadowing occurs when a variable declared in an inner scope has the same name as a variable in an outer scope. You cannot redeclare <code>let</code> or <code>const</code> twice in the same scope.</p>
<pre class="code-block"><code>function outerScope() {
    const x = 20;
    console.log("outer scope:", x); // 20
    function innerScope() {
        const x = 10;
        console.log("inner scope:", x); // 10
    }
    innerScope();
}
outerScope();</code></pre>
            <div class="edit_image"><img src="images/js/shadowing_variable.png" class="img-fluid" alt="Shadowing variable"></div>
        `
    },
    {
        category: "Loops & Functions",
        question: "What is the difference between call, apply and bind? (with examples)",
        answer: `
            <div class="edit_image"><img src="images/call_apply_bind.png" class="img-fluid" alt="call apply bind"></div>
        `
    },
    {
        category: "Basics",
        question: "Difference between “==” and “===” operators (with examples)",
        answer: `
            <p>
                1. <code>==</code> (Loose equality) compares values after performing type coercion.<br>
                2. <code>===</code> (Strict equality) compares both <strong>value AND data type</strong> without type conversion.
            </p>
<pre class="code-block"><code>var x = 3;
var y = "3";
console.log(x == y);  // true  (values match after coercion)
console.log(x === y); // false (number vs string)</code></pre>
        `
    },
    {
        category: "Basics",
        question: "Implicit Coercion / Type Coercion.",
        answer: `
            <div class="edit_image"><img src="images/corcian.png" class="img-fluid" alt="Implicit coercion"></div>
        `
    },
    {
        category: "Basics",
        question: "What’s the difference between JavaScript and Java?",
        answer: `
            <ul>
                <li>JavaScript is a dynamically-typed, prototype-based scripting language; Java is a statically-typed, class-based OOP programming language.</li>
                <li>JavaScript runs inside web browsers and Node.js; Java runs on the JVM (Java Virtual Machine).</li>
                <li>Java code is compiled to bytecode first; JavaScript is interpreted / JIT-compiled at runtime.</li>
            </ul>
        `
    },
    {
        category: "OOPs & Prototypes",
        question: "What are object prototypes / prototype chain and why do we call JavaScript a prototype-based language?",
        answer: `
            <div class="edit_image"><img src="images/prototype.png" class="img-fluid" alt="Prototype"></div>
            <div class="edit_image"><img src="images/design_pattern.png" class="img-fluid" alt="Prototype design pattern"></div>
            <div class="edit_image"><img src="images/js/prototype_explained.png" class="img-fluid" alt="Prototype explained"></div>
        `
    },
    {
        category: "Scope & Closures",
        question: "Define Hoisting in JavaScript. Can we hoist an arrow function?",
        answer: `
            <div class="edit_image"><img src="images/hoisting.png" class="img-fluid" alt="Hoisting"></div>
            <p class="mt-2"><strong>No</strong>, we cannot hoist function expressions or arrow functions assigned to <code>let</code>/<code>const</code> (TDZ) or <code>var</code> (starts as <code>undefined</code>).</p>
        `
    },
    {
        category: "Loops & Functions",
        question: "Function declaration vs function expression, 4 ways to write a function, and why we use the return keyword?",
        answer: `
            <div class="edit_image"><img src="images/function_expression.png" class="img-fluid" alt="Function declaration vs expression"></div>
            <h5 class="text-center bg-primary text-white py-2 rounded mt-3">Four ways to write a function</h5>
            <div class="edit_image"><img src="images/js/waytowrite_function.png" class="img-fluid" alt="Ways to write function"></div>
            <h5 class="text-center bg-primary text-white py-2 rounded mt-3">Return Keyword in a Function</h5>
            <div class="edit_image"><img src="images/js/return_keyword_fuction.png" class="img-fluid" alt="Return keyword"></div>
        `
    },
    {
        category: "Basics",
        question: "Statement and Expression (Difference)",
        answer: `
            <p>
                <strong>Statement:</strong> A complete instruction that performs an action (e.g., <code>let sum = a + b;</code>, <code>if (...) {}</code>).<br>
                <strong>Expression:</strong> Any unit of code that evaluates to a value (e.g., <code>a + 10</code>, <code>5</code>, <code>"hello"</code>).
            </p>
        `
    },
    {
        category: "Basics",
        question: "History of JavaScript and its features introduced in ES6 (ECMAScript).",
        answer: `
            <p>ECMA stands for European Computer Manufacturers Association — the organization that standardizes JavaScript (ES5 2009, ES6 2015, ES7, ES8, ES9 2018...).</p>
            <div class="edit_image"><img src="images/es5_es9.png" class="img-fluid" alt="ES5 to ES9 features"></div>
        `
    },
    {
        category: "Async & Workers",
        question: "Difference between Async/Await and Generators? Define Async/Await and fetch() CRUD operations.",
        answer: `
            <p><strong>Async/Await:</strong> Executes promise-based asynchronous code cleanly in sequential-looking syntax using <code>try...catch</code>.</p>
            <p><strong>Generators (<code>function*</code>):</strong> Functions that can pause execution using <code>yield</code> and resume later, returning <code>{ value, done }</code>.</p>
            <div class="edit_image">
                <audio controls><source src="images/async&await.mp3" type="audio/mpeg"></audio>
                <audio controls><source src="images/generator.mp3" type="audio/mpeg"></audio>
            </div>
            <div class="edit_image"><img src="images/async_await1.png" class="img-fluid" alt="Async await 1"></div>
            <div class="edit_image"><img src="images/async_await2.png" class="img-fluid" alt="Async await 2"></div>
            <p><strong>fetch():</strong> Introduced in ES6 as a modern promise-based replacement for <code>XMLHttpRequest</code> / jQuery AJAX.</p>
            <div class="edit_image"><img src="images/fetch1.png" class="img-fluid" alt="Fetch 1"></div>
            <div class="edit_image"><img src="images/fetch2.png" class="img-fluid" alt="Fetch 2"></div>
            <div class="edit_image"><img src="images/fetch_crude1.png" class="img-fluid" alt="Fetch CRUD 1"></div>
            <div class="edit_image"><img src="images/fetch_crude2.png" class="img-fluid" alt="Fetch CRUD 2"></div>
            <div class="edit_image"><img src="images/fetch_crude3.png" class="img-fluid" alt="Fetch CRUD 3"></div>
        `
    },
    {
        category: "Scope & Closures",
        question: "What is a Temporal Dead Zone (TDZ)? And how to style the active navbar link in JS?",
        answer: `
            <p>
                Temporal Dead Zone (TDZ) is the period between entering a block scope and the actual initialization of a <code>let</code> or <code>const</code> variable. Accessing the variable in the TDZ throws a <code>ReferenceError</code>.
            </p>
<pre class="code-block"><code>console.log(aj); // ReferenceError: Cannot access 'aj' before initialization
let aj = 10;</code></pre>
            <p class="text-primary fw-bold mt-3">Highlight active navbar link using JS:</p>
<pre class="code-block"><code>document.querySelectorAll('.nav-link').forEach(link =&gt; {
    if (link.href === window.location.href) {
        link.setAttribute('aria-current', 'page');
    }
});</code></pre>
            <div class="link">
                <a href="https://www.youtube.com/watch?v=HpjW9eaFLIg" target="_blank">Active page navbar link video</a>
            </div>
        `
    },
    {
        category: "Loops & Functions",
        question: "Define Throttling and Debouncing?",
        answer: `
            <p>Both are optimization techniques to limit how often a function runs during frequent events (like typing, scrolling, or resizing):</p>
            <ul>
                <li><strong class="text-info">Debouncing:</strong> Delays execution until the user <strong>stops</strong> triggering the event for a specified wait time (e.g., Search bar API call 300ms after user stops typing).</li>
                <li><strong class="text-info">Throttling:</strong> Guarantees the function runs at most <strong>once every X milliseconds</strong> while the event keeps firing (e.g., Scroll position listener or button spam protection).</li>
            </ul>
<pre class="code-block"><code>// Debounce Example
function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() =&gt; fn.apply(this, args), delay);
    };
}

// Throttle Example
function throttle(fn, limit) {
    let inThrottle = false;
    return function (...args) {
        if (!inThrottle) {
            fn.apply(this, args);
            inThrottle = true;
            setTimeout(() =&gt; (inThrottle = false), limit);
        }
    };
}</code></pre>
        `
    },
    {
        category: "OOPs & Prototypes",
        question: "Define OOPs, Class, Object, super() and Inheritance in JavaScript.",
        answer: `
            <p>
                OOP (Object-Oriented Programming) organizes code into modular, reusable blueprints called <strong>Classes</strong> and instances called <strong>Objects</strong>.
                Classes contain properties (data) and methods (actions).
            </p>
            <div class="edit_image"><img src="images/opps_method.png" class="img-fluid" alt="OOPs methods"></div>
            <div class="edit_image"><img src="images/opps_principal.png" class="img-fluid" alt="OOPs principles"></div>
            <div class="edit_image"><img src="images/opps_method2.png" class="img-fluid" alt="Constructor super prototype"></div>
            <p><strong>Inheritance:</strong> One child class acquires properties and methods from a parent class using <code>extends</code>. When a child class has its own <code>constructor()</code>, it must call <code>super()</code> first.</p>
            <div class="edit_image"><img src="images/inheritance.png" class="img-fluid" alt="Inheritance"></div>
        `
    },
    {
        category: "DOM & Events",
        question: "What's the difference between event.preventDefault() and event.stopPropagation()?",
        answer: `
            <ul>
                <li><code>event.preventDefault()</code> stops the browser's default action (e.g., stopping a form from submitting/reloading or stopping an <code>&lt;a&gt;</code> tag from navigating).</li>
                <li><code>event.stopPropagation()</code> stops the event from bubbling up (or capturing down) to parent/child DOM elements.</li>
            </ul>
        `
    },
    {
        category: "Basics",
        question: "What are the various data types that exist in JavaScript?",
        answer: `
            <div class="edit_image"><img src="images/data_type.png" class="img-fluid" alt="Data types in JS"></div>
        `
    },
    {
        category: "Basics",
        question: "How to debug JavaScript code?",
        answer: `
            <p>We can use <code>console.log()</code>, browser DevTools breakpoints, or the <code>debugger;</code> keyword to pause code execution and inspect variable values line by line.</p>
            <div class="edit_image"><img src="images/debug.png" class="img-fluid" alt="Debugging JS"></div>
            <div class="link">
                <a href="https://www.youtube.com/watch?v=KP_0vpKVdok" target="_blank">Console debugging</a> |
                <a href="https://www.youtube.com/watch?v=ek2hhFZNul8&t=78s" target="_blank">Debugger keyword</a>
            </div>
        `
    },
    {
        category: "Loops & Functions",
        question: "Define arrow function and its benefits.",
        answer: `
            <div class="edit_image"><img src="images/arrow.png" class="img-fluid" alt="Arrow function 1"></div>
            <p>Arrow functions offer shorter syntax, implicit return for single expressions, and lexical <code>this</code> binding.</p>
            <div class="edit_image"><img src="images/arrow_function.png" class="img-fluid" alt="Arrow function 2"></div>
        `
    },
    {
        category: "DOM & Events",
        question: "What is DOM, what is the use of document object, and how can HTML elements be accessed in JavaScript?",
        answer: `
            <p>
                <strong>DOM (Document Object Model):</strong> A tree-like representation of an HTML page created by the browser. The <code>document</code> object is the entry point to access, create, modify, or delete HTML elements and styles dynamically.
            </p>
            <ul>
                <li><code>document.getElementById("id")</code></li>
                <li><code>document.getElementsByClassName("class")</code> / <code>getElementsByTagName("div")</code></li>
                <li><code>document.querySelector(".selector")</code> / <code>querySelectorAll(".selector")</code></li>
            </ul>
            <div class="edit_image"><img src="images/DOM.png" class="img-fluid" alt="DOM and Events"></div>
        `
    },
    {
        category: "Basics",
        question: "Difference between client-side and server-side scripting.",
        answer: `
            <div class="edit_image"><img src="images/clientVsserver.png" class="img-fluid" alt="Client vs Server side"></div>
        `
    },
    {
        category: "Objects & Arrays",
        question: "Rest parameter and spread operator (Differences & Examples)",
        answer: `
            <div class="edit_image"><img src="images/rest_spread.png" class="img-fluid" alt="Rest vs Spread"></div>
            <p>
                <strong>Spread operator (<code>...</code>):</strong> Unpacks elements of an array/object (can appear anywhere).<br>
                <strong>Rest parameter (<code>...</code>):</strong> Packs remaining function arguments into an array (must be the last parameter).
            </p>
        `
    },
    {
        category: "Async & Workers",
        question: "Promises & Promise.all in JavaScript. Why were Promises, Callbacks, and Async/Await introduced?",
        answer: `
            <p>
                Promises handle asynchronous operations cleanly and avoid <strong>Callback Hell</strong>.
                A Promise has states: <strong>Pending</strong>, <strong>Fulfilled</strong> (resolved), <strong>Rejected</strong>, and <strong>Settled</strong>.
            </p>
            <div class="edit_image"><img src="images/promise1.png" class="img-fluid" alt="Promise 1"></div>
            <div class="edit_image"><img src="images/promise2.png" class="img-fluid" alt="Promise 2"></div>
            <div class="edit_image"><img src="images/promise3.png" class="img-fluid" alt="Promise 3"></div>
            <p><strong>Promise.all([p1, p2, p3]):</strong> Resolves when ALL promises fulfill; rejects immediately if any one fails.</p>
            <div class="edit_image"><img src="images/promise_all.png" class="img-fluid" alt="Promise.all"></div>
            <h5 class="text-center bg-primary text-white py-2 rounded mt-3">Why Promises, Callbacks &amp; Async/Await were introduced</h5>
            <div class="edit_image"><img src="images/js/sync&async.png" class="img-fluid" alt="Sync vs Async"></div>
            <h5 class="text-center bg-primary text-white py-2 rounded mt-3">Output-based coding question</h5>
            <div class="edit_image"><img src="images/js/code_testing.png" class="img-fluid" alt="Code testing output"></div>
        `
    },
    {
        category: "Loops & Functions",
        question: "Define map and reduce.",
        answer: `
            <p><code>map((value, index, array) =&gt; ...)</code> creates a new transformed array of the same length. <code>reduce((acc, curr) =&gt; ..., initialValue)</code> reduces an array to a single accumulated value.</p>
            <div class="edit_image"><img src="images/map_reducer.png" class="img-fluid" alt="Map and reducer"></div>
        `
    },
    {
        category: "Loops & Functions",
        question: "Pure and Impure functions.",
        answer: `
            <div class="edit_image"><img src="images/pureVsimpure.png" class="img-fluid" alt="Pure vs Impure function"></div>
        `
    },
    {
        category: "Async & Workers",
        question: "What is AJAX?",
        answer: `
            <div class="edit_image"><img src="images/ajax.png" class="img-fluid" alt="AJAX"></div>
        `
    },
    {
        category: "Loops & Functions",
        question: "Immediately Invoked Function Expression (IIFE) in JavaScript",
        answer: `
            <div class="edit_image"><img src="images/ief.png" class="img-fluid" alt="IIFE"></div>
        `
    },
    {
        category: "Coding & Output",
        question: "Guess the output (JS tricky question).",
        answer: `
            <div class="edit_image"><img src="images/guess.png" class="img-fluid" alt="Guess output"></div>
        `
    },
    {
        category: "Objects & Arrays",
        question: "Set, WeakSet, Map and WeakMap",
        answer: `
            <div class="edit_image"><img src="images/weakset_weakmap.png" class="img-fluid" alt="Set WeakSet Map WeakMap"></div>
        `
    },
    {
        category: "Basics",
        question: "What is NaN property in JavaScript?",
        answer: `
            <div class="edit_image"><img src="images/NAN.png" class="img-fluid" alt="NaN"></div>
        `
    },
    {
        category: "DOM & Events",
        question: "How to validate a form and email (RegEx) in JavaScript? How to submit a form on button click?",
        answer: `
            <div class="edit_image"><img src="images/form_validation.png" class="img-fluid" alt="Form validation"></div>
            <div class="edit_image"><img src="images/form_submit_onClick.png" class="img-fluid" alt="Form submit on click"></div>
            <div class="edit_image"><img src="images/email_validation.png" class="img-fluid" alt="Email regex validation"></div>
            <div class="link">
                <a href="https://regex101.com/" target="_blank">Regex101 Tester</a> |
                <a href="https://www.youtube.com/watch?v=fQ9QkBGohLw" target="_blank">Form validation video</a> |
                <a href="https://www.youtube.com/watch?v=-6bJ-l8PXAQ" target="_blank">Email validation video</a>
            </div>
        `
    },
    {
        category: "Browser & Storage",
        question: "What is the use of window object, history object, and BOM (Browser Object Model)?",
        answer: `
            <div class="edit_image"><img src="images/window_object2.png" class="img-fluid" alt="Window and history object"></div>
            <div class="edit_image"><img src="images/bom.png" class="img-fluid" alt="BOM"></div>
        `
    },
    {
        category: "Basics",
        question: "What are Import and Export (ES6 Modules) in JavaScript?",
        answer: `
            <p>Modules allow splitting large codebases into separate reusable files using <code>export</code> (named or default) and <code>import</code>.</p>
            <div class="edit_image"><img src="images/module_js.png" class="img-fluid" alt="ES6 Modules"></div>
        `
    },
    {
        category: "Basics",
        question: "What are some popular JavaScript frameworks and libraries and their uses?",
        answer: `
            <ul>
                <li><strong class="text-info">React.js:</strong> Component-based UI library for building fast Single Page Applications (SPAs).</li>
                <li><strong class="text-info">Next.js:</strong> Full-stack React framework with Server-Side Rendering (SSR) and routing.</li>
                <li><strong class="text-info">Angular:</strong> Complete TypeScript-based front-end framework by Google.</li>
                <li><strong class="text-info">Vue.js:</strong> Lightweight, progressive front-end framework.</li>
                <li><strong class="text-info">Node.js &amp; Express.js:</strong> Server-side runtime and backend API framework.</li>
            </ul>
        `
    },
    {
        category: "Basics",
        question: "What is the difference between Undefined, Undeclared (not defined), and Null in JavaScript?",
        answer: `
            <ul>
                <li><strong class="text-info">Undefined:</strong> A variable has been declared (e.g. <code>let a;</code>) but no value has been assigned yet. <code>typeof a === "undefined"</code>.</li>
                <li><strong class="text-info">Undeclared (not defined):</strong> Variable was never declared at all. Accessing it throws a <code>ReferenceError</code>.</li>
                <li><strong class="text-info">Null:</strong> An intentional assignment representing "no value" or empty object (e.g. <code>let user = null;</code>).</li>
            </ul>
        `
    },
    {
        category: "Objects & Arrays",
        question: "Destructuring assignment in JavaScript (Arrays & Objects).",
        answer: `
            <p>Destructuring unpacks values from arrays or properties from objects into distinct variables.</p>
            <div class="edit_image"><img src="images/destructuring.png" class="img-fluid" alt="Destructuring"></div>
<pre class="code-block"><code>let x = [1, 2, "sarfraz"];
const [first, second, third] = x; // 1, 2, "sarfraz"

let user = { name: "sarfraz", age: 25 };
let { name, age } = user; // "sarfraz", 25

// Rename while destructuring
let user1 = { surname: "Mr", sex: "Male" };
let { surname: s, sex: se } = user1;</code></pre>
        `
    },
    {
        category: "Basics",
        question: "Difference between exec(), match(), search(), replace() and test() methods (Regular Expressions).",
        answer: `
            <div class="edit_image"><img src="images/regular_expression.png" class="img-fluid" alt="Regular expressions"></div>
        `
    },
    {
        category: "Loops & Functions",
        question: "Define Function Currying.",
        answer: `
            <div class="edit_image"><img src="images/currying.png" class="img-fluid" alt="Currying"></div>
        `
    },
    {
        category: "Basics",
        question: "Types of errors in JavaScript.",
        answer: `
            <p><strong>ReferenceError:</strong> Calling an undeclared variable/function. <strong>TypeError:</strong> Performing an invalid operation on a wrong data type. <strong>SyntaxError:</strong> Invalid JS syntax.</p>
            <div class="edit_image"><img src="images/errors.png" class="img-fluid" alt="JS Errors"></div>
            <div class="link"><a href="https://www.youtube.com/watch?v=y6f6S4ZH-sU" target="_blank">Errors video</a></div>
        `
    },
    {
        category: "DOM & Events",
        question: "How to write HTML / text dynamically (innerHTML vs innerText), change CSS styles, and hide/show elements?",
        answer: `
<pre class="code-block"><code>// Change HTML &amp; Text
document.getElementById("box").innerHTML = "&lt;h2&gt;Hello Sarfraz&lt;/h2&gt;";
document.getElementById("box").innerText = "Hello Sarfraz";

// Change Style &amp; Background
document.querySelector("h1").style.color = "red";
document.body.style.backgroundColor = "lightblue";

// Hide &amp; Show
function hide() { document.querySelector("h1").style.display = "none"; }
function show() { document.querySelector("h1").style.display = "block"; }</code></pre>
        `
    },
    {
        category: "Basics",
        question: "Difference between Document and Window? Is JavaScript statically typed or dynamically typed?",
        answer: `
            <p><strong>Window vs Document:</strong> <code>window</code> is the global browser object (holds location, history, timers, variables); <code>document</code> is a property of <code>window</code> representing the HTML DOM.</p>
            <p><strong>Dynamically Typed:</strong> JavaScript is dynamically typed — you don't specify variable types like <code>int</code> or <code>string</code> beforehand; types are determined at runtime.</p>
        `
    },
    {
        category: "Objects & Arrays",
        question: "Pass by Value vs Pass by Reference?",
        answer: `
            <div class="edit_image"><img src="images/passed_by.png" class="img-fluid" alt="Pass by value vs reference"></div>
        `
    },
    {
        category: "OOPs & Prototypes",
        question: "Use of a constructor function (with examples)?",
        answer: `
            <p>Constructor functions act as blueprints to create multiple objects with similar properties and methods.</p>
<pre class="code-block"><code>function Person(name, age, gender) {
    this.name = name;
    this.age = age;
    this.gender = gender;
}
const person1 = new Person("Vivek", 76, "male");
const person2 = new Person("Courtney", 34, "female");</code></pre>
        `
    },
    {
        category: "Coding & Output",
        question: "What is Memoization?",
        answer: `
            <div class="edit_image"><img src="images/memoization.png" class="img-fluid" alt="Memoization"></div>
        `
    },
    {
        category: "Coding & Output",
        question: "Recursion & How to flatten a nested Array ([[[3,4]]])? How to fetch header/footer HTML?",
        answer: `
            <div class="edit_image"><img src="images/recursion.png" class="img-fluid" alt="Recursion"></div>
<pre class="code-block"><code>// Flatten nested array
const nested = [1, [[[2, 3]]], [4, 5, [6, 7], [[8, 9]]]];
function flatten(arr) {
    const result = [];
    arr.forEach((item) =&gt; {
        if (Array.isArray(item)) {
            result.push(...flatten(item));
        } else {
            result.push(item);
        }
    });
    return result;
}
console.log(flatten(nested)); // [1, 2, 3, 4, 5, 6, 7, 8, 9]
// Modern built-in alternative: nested.flat(Infinity)</code></pre>
<pre class="code-block"><code>// Fetch header/footer HTML into a div
const foot = document.querySelector(".footer1");
fetch("footer.html").then(res =&gt; res.text()).then(data =&gt; {
    foot.innerHTML = data;
});</code></pre>
        `
    },
    {
        category: "Objects & Arrays",
        question: "How to convert an object into an array (Object.keys, Object.values, Object.entries)?",
        answer: `
<pre class="code-block"><code>let obj = { id: "1", name: "user22", age: "26", work: "programmer" };
console.log(Object.keys(obj));    // ["id", "name", "age", "work"]
console.log(Object.values(obj));  // ["1", "user22", "26", "programmer"]
console.log(Object.entries(obj)); // [["id","1"], ["name","user22"], ...]</code></pre>
        `
    },
    {
        category: "Browser & Storage",
        question: "What are the pop-up boxes available in JavaScript? How to detect OS of the client?",
        answer: `
            <p><code>alert()</code>, <code>confirm()</code>, and <code>prompt()</code>.</p>
            <div class="edit_image"><img src="images/popup_box1.png" class="img-fluid" alt="Popup boxes and OS detection"></div>
        `
    },
    {
        category: "DOM & Events",
        question: "What is the difference between Event Capturing and Event Bubbling?",
        answer: `
            <div class="edit_image"><img src="images/event_capturing.png" class="img-fluid" alt="Event capturing and bubbling"></div>
        `
    },
    {
        category: "Objects & Arrays",
        question: "How do you empty an array in JavaScript? And what is [[[ ]]]?",
        answer: `
<pre class="code-block"><code>let arr = [1, 2, 3, 4];
// Method 1: Reassign empty array
arr = [];
// Method 2: Set length to 0 (mutates original array)
arr.length = 0;
// Method 3: Splice
arr.splice(0, arr.length);
// Method 4: Pop in while loop
while (arr.length &gt; 0) { arr.pop(); }</code></pre>
            <p><strong>What is <code>[[[]]]</code>?</strong> It is a 3-dimensional (3D) nested array — an array containing an array containing an empty array.</p>
            <div class="edit_image"><img src="images/empty_array.png" class="img-fluid" alt="Empty array"></div>
        `
    },
    {
        category: "Coding & Output",
        question: "Coding: Check Prime Number, Odd/Even, and Sum of Digits",
        answer: `
<pre class="code-block"><code>// 1. Prime Number Check
function isPrime(num) {
    if (num &lt;= 1) return false;
    for (let i = 2; i &lt;= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// 2. Odd or Even
const checkEvenOdd = (num) =&gt; (num % 2 === 0 ? "Even" : "Odd");

// 3. Sum of Digits (e.g., 346 -&gt; 13)
let num = 346, sum = 0;
for (let ch of num.toString()) {
    sum += parseInt(ch);
}
console.log(sum); // 13</code></pre>
        `
    },
    {
        category: "Coding & Output",
        question: "Coding: Find Largest, Second Largest & Third Largest number in an array",
        answer: `
<pre class="code-block"><code>let arr = [10, 5, 0, 90, 398, 900, 200, 99, 500];
let max = -Infinity, smax = -Infinity, tmax = -Infinity;

for (let val of arr) {
    if (val &gt; max) {
        tmax = smax;
        smax = max;
        max = val;
    } else if (val &gt; smax &amp;&amp; val !== max) {
        tmax = smax;
        smax = val;
    } else if (val &gt; tmax &amp;&amp; val !== smax &amp;&amp; val !== max) {
        tmax = val;
    }
}
console.log("1st:", max, "2nd:", smax, "3rd:", tmax);</code></pre>
        `
    },
    {
        category: "Coding & Output",
        question: "Coding: Print star triangles, Remove whitespaces, Sum/Average of array, and Move zeros [2,0,3,0,5] -> [2,3,5,0,0]",
        answer: `
<pre class="code-block"><code>// 1. Star Triangle
for (let i = 1; i &lt;= 5; i++) {
    console.log("*".repeat(i));
}

// 2. Remove all whitespaces
let str = "some string is playing";
console.log(str.replace(/\\s+/g, "")); // "somestringisplaying"

// 3. Sum &amp; Average using reduce
let nums = [2, 4, 8, 6];
let total = nums.reduce((a, b) =&gt; a + b, 0);
let avg = total / nums.length; // 5

// 4. Move zeros to start or end
let arr = [2, 0, 3, 0, 5];
let nonZeros = arr.filter(x =&gt; x !== 0);
let zeros = new Array(arr.length - nonZeros.length).fill(0);
console.log([...nonZeros, ...zeros]); // [2, 3, 5, 0, 0]</code></pre>
        `
    },
    {
        category: "Coding & Output",
        question: "How to loop through an array of objects & tricky Promise/for-in output questions?",
        answer: `
            <div class="edit_image"><img src="images/array of object.png" class="img-fluid" alt="Array of objects"></div>
<pre class="code-block"><code>// 1. for..in vs for..of with custom property
let arr = [3, 4, 5, 6];
arr.foo = "Hi";
for (let i in arr) console.log(i); // "0", "1", "2", "3", "foo" (keys)
for (let i of arr) console.log(i); // 3, 4, 5, 6 (values)

// 2. Promise + finally() output
const promise = new Promise((res) =&gt; res(2));
promise.then(v =&gt; { console.log(v); return v * 2; })       // 2
       .then(v =&gt; { console.log(v); return v * 2; })       // 4
       .finally(v =&gt; { console.log(v); return 0; })        // undefined (finally receives no arg)
       .then(v =&gt; { console.log(v); });                    // 8</code></pre>
        `
    },
    {
        category: "DOM & Events",
        question: "How to toggle (hide and show) an element on button click?",
        answer: `
            <div class="edit_image"><img src="images/toggle_example.png" class="img-fluid" alt="Toggle example"></div>
            <div class="edit_image"><img src="images/toggleWithJs.png" class="img-fluid" alt="Toggle with JS"></div>
        `
    },
    {
        category: "Async & Workers",
        question: "Define Event Loop, Event Delegation, Synchronous vs Asynchronous, and remove elements using splice().",
        answer: `
            <p>
                <strong>Event Delegation:</strong> Instead of attaching event listeners to every child item, attach a single listener to their parent element and use <code>e.target</code> to identify which child was clicked. Improves performance and handles dynamically added elements automatically.
            </p>
            <div class="edit_image"><img src="images/delegation.png" class="img-fluid" alt="Event delegation"></div>
            <div class="link">
                <a href="https://www.youtube.com/watch?v=SgZR70l_UHc" target="_blank">Event Delegation video</a> |
                <a href="https://www.youtube.com/watch?v=fuTWE0Mupzk&t=379s" target="_blank">Event Loop video</a>
            </div>
            <p class="mt-2"><strong>Synchronous vs Asynchronous:</strong> JavaScript executes synchronous code on the Call Stack line-by-line first, then processes asynchronous callbacks (Promises, <code>setTimeout</code>, <code>fetch</code>) via the Event Loop.</p>
            <div class="edit_image"><img src="images/event_loop.png" class="img-fluid" alt="Event loop"></div>
<pre class="code-block"><code>let arr = [1, 2, 3, 4, 5];
arr.splice(arr.indexOf(2), 1); // removes 2 -&gt; [1, 3, 4, 5]
arr.splice(arr.indexOf(4), 1); // removes 4 -&gt; [1, 3, 5]</code></pre>
        `
    },

    // ====== NEWLY ADDED IMPORTANT JAVASCRIPT INTERVIEW QUESTIONS ======

    {
        category: "Async & Workers",
        question: "How does the Event Loop work? Microtask Queue vs Macrotask (Callback) Queue (with output)?",
        answer: `
            <p>JavaScript is single-threaded, yet handles async tasks using the <strong>Call Stack</strong>, <strong>Web APIs</strong>, <strong>Microtask Queue</strong>, and <strong>Macrotask Queue</strong>:</p>
            <ol>
                <li><strong>Call Stack:</strong> Executes all synchronous code immediately.</li>
                <li><strong>Microtask Queue (High Priority):</strong> Holds <code>Promise.then/catch/finally</code>, <code>queueMicrotask</code>, and <code>MutationObserver</code>. Runs <strong>completely empty</strong> right after synchronous code before ANY Macrotask.</li>
                <li><strong>Macrotask / Callback Queue (Lower Priority):</strong> Holds <code>setTimeout</code>, <code>setInterval</code>, and DOM events.</li>
            </ol>
<pre class="code-block"><code>console.log("1");
setTimeout(() =&gt; console.log("2"), 0);
Promise.resolve().then(() =&gt; console.log("3"));
console.log("4");

// Output: 1 -&gt; 4 -&gt; 3 -&gt; 2</code></pre>
        `
    },
    {
        category: "Async & Workers",
        question: "What is the difference between Promise.all, Promise.allSettled, Promise.race, and Promise.any?",
        answer: `
            <ul>
                <li><strong class="text-info">Promise.all([]):</strong> Waits for ALL promises to resolve. Fails immediately if even ONE rejects.</li>
                <li><strong class="text-info">Promise.allSettled([]):</strong> Waits for ALL promises to finish (whether fulfilled or rejected) and returns an array of status objects. Never fails.</li>
                <li><strong class="text-info">Promise.race([]):</strong> Returns the result of the FIRST promise that settles (resolves OR rejects).</li>
                <li><strong class="text-info">Promise.any([]):</strong> Returns the FIRST promise that <strong>fulfills</strong> (ignores rejections unless ALL reject).</li>
            </ul>
        `
    },
    {
        category: "Coding & Output",
        question: "Classic Interview Question: setTimeout inside a for-loop with var vs let?",
        answer: `
            <p>With <code>var</code> (function-scoped), there is only one shared <code>i</code> variable, so by the time <code>setTimeout</code> runs, the loop has finished and <code>i</code> is <code>3</code>. With <code>let</code> (block-scoped), each iteration gets its own copy of <code>i</code>.</p>
<pre class="code-block"><code>for (var i = 0; i &lt; 3; i++) {
    setTimeout(() =&gt; console.log("var:", i), 100);
}
// Output: 3, 3, 3

for (let j = 0; j &lt; 3; j++) {
    setTimeout(() =&gt; console.log("let:", j), 100);
}
// Output: 0, 1, 2</code></pre>
        `
    },
    {
        category: "Basics",
        question: "What are Optional Chaining (?.) and Nullish Coalescing (??) vs Logical OR (||)?",
        answer: `
            <ul>
                <li><strong class="text-info">Optional Chaining (<code>?.</code>):</strong> Safely accesses deeply nested properties without throwing a <code>TypeError</code> if an intermediate value is <code>null</code> or <code>undefined</code>.<br>
                    <code>console.log(user?.address?.city);</code></li>
                <li><strong class="text-info">Nullish Coalescing (<code>??</code>) vs OR (<code>||</code>):</strong> <code>||</code> falls back on ANY falsy value (<code>0</code>, <code>""</code>, <code>false</code>, <code>null</code>, <code>undefined</code>), whereas <code>??</code> ONLY falls back when the left side is <code>null</code> or <code>undefined</code>.</li>
            </ul>
<pre class="code-block"><code>let score = 0;
console.log(score || 10); // 10 (wrong if 0 is valid!)
console.log(score ?? 10); // 0  (preserves 0!)</code></pre>
        `
    },
    {
        category: "Objects & Arrays",
        question: "What is the difference between Object.freeze() and Object.seal()?",
        answer: `
            <ul>
                <li><strong class="text-info">Object.freeze(obj):</strong> Completely locks an object — you CANNOT add new properties, delete properties, OR modify existing property values (shallow).</li>
                <li><strong class="text-info">Object.seal(obj):</strong> Prevents adding or deleting properties, BUT you <strong>CAN still modify</strong> the values of existing properties.</li>
            </ul>
        `
    },
    {
        category: "Coding & Output",
        question: "What is a Polyfill in JavaScript? Write a Polyfill for Array.prototype.map().",
        answer: `
            <p>A <strong>Polyfill</strong> is a piece of code that provides modern JavaScript functionality on older browsers/environments that do not natively support it.</p>
<pre class="code-block"><code>Array.prototype.myMap = function (callback) {
    const result = [];
    for (let i = 0; i &lt; this.length; i++) {
        result.push(callback(this[i], i, this));
    }
    return result;
};

console.log([1, 2, 3].myMap(x =&gt; x * 2)); // [2, 4, 6]</code></pre>
        `
    }
];