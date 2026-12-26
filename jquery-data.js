var PAGE_CONFIG = {
    title: "jQuery Interview Q&A",
    subtitle: "Selectors, DOM Manipulation, Events, Effects, Plugins & AJAX",
    activeNav: "jQuery.html"
};

var QA_DATA = [
    {
        category: "Basics",
        question: "What is difference between jQuery and JavaScript and what are jQuery features? How and when can we use jQuery?",
        answer: `
            <div class="edit_image"><img src="images/jquery_feature_difference.png" class="img-fluid" alt="jQuery vs JS"></div>
            <p>We can use jQuery to apply CSS, call functions on events, traverse the DOM, handle AJAX, and add effects/animations.</p>
            <p>We can download the jQuery file (or use CDN) and add it inside <code>&lt;script src="..."&gt;&lt;/script&gt;</code> in the head or before closing body tag.</p>
        `
    },
    {
        category: "Effects & CSS",
        question: "What are the jQuery functions used to provide effects? Define chaining method.",
        answer: `
            <div class="edit_image"><img src="images/jQuery_effectMethods.png" class="img-fluid" alt="jQuery effect methods"></div>
        `
    },
    {
        category: "Effects & CSS",
        question: "What is the use of css() method in jQuery? How to add and remove CSS classes to an element using jQuery?",
        answer: `
            <div class="edit_image"><img src="images/jQuery_css_methods.png" class="img-fluid" alt="jQuery CSS methods"></div>
        `
    },
    {
        category: "Traversing",
        question: "What is the difference between find() and children() methods? Why is jQuery useful over plain older JS?",
        answer: `
            <div class="edit_image"><img src="images/jQuery_find_children.png" class="img-fluid" alt="find vs children"></div>
            <p>
                jQuery makes DOM traversal, event handling, animations, and AJAX concise, cross-browser compatible, and reusable with short syntax.
            </p>
        `
    },
    {
        category: "Traversing",
        question: "Write a jQuery has(), is() and each() methods?",
        answer: `
            <div class="edit_image"><img src="images/jQuery_has_each_isMethods.png" class="img-fluid" alt="has each is methods"></div>
        `
    },
    {
        category: "Events",
        question: "What are jQuery events? Give examples of mouse & form events.",
        answer: `
            <div class="edit_image"><img src="images/jQuery_mouseEvent.png" class="img-fluid" alt="jQuery mouse events"></div>
            <div class="edit_image"><img src="images/jQuery_formEvents.png" class="img-fluid" alt="jQuery form events"></div>
            <div class="edit_image"><img src="images/jQuery_event2.png" class="img-fluid" alt="jQuery events 2"></div>
        `
    },
    {
        category: "Basics",
        question: "What is jQuery? Does jQuery work for both HTML and XML? Is it a JS or JSON library?",
        answer: `
            <p>
                jQuery is a lightweight, cross-browser, client-side JavaScript library based on "Write Less, Do More".
                It simplifies HTML DOM manipulation, event handling, CSS animations, and AJAX.
            </p>
            <ul>
                <li><strong>Does jQuery work for both HTML and XML?</strong> jQuery is built primarily for HTML DOM manipulation (though it can parse XML via <code>$.parseXML()</code>).</li>
                <li><strong>Is jQuery a JS or JSON library?</strong> jQuery is a single JavaScript library file (not JSON).</li>
            </ul>
        `
    },
    {
        category: "Basics",
        question: "What is CDN? Types of CDN, goal, and advantages of using CDN?",
        answer: `
            <p>
                <strong>CDN</strong> stands for <strong>Content Delivery Network</strong>. Instead of hosting and serving the ~30KB minified jQuery file from your own server on every visit, a CDN delivers it from globally distributed edge servers (reducing your server bandwidth and load).
            </p>
            <p><strong>Advantages:</strong> Reduces server load, saves bandwidth, faster loading from nearest edge node, and browser caching across sites.</p>
            <p><strong>Common CDNs:</strong> Google Hosted Libraries, Microsoft AJAX CDN, cdnjs / jQuery official CDN.</p>
        `
    },
    {
        category: "Selectors",
        question: "What are the selectors in jQuery? How many types of selectors in jQuery?",
        answer: `
            <div class="edit_image"><img src="images/jQuery_selectors.png" class="img-fluid" alt="jQuery selectors"></div>
        `
    },
    {
        category: "Basics",
        question: "Why do we use jQuery?",
        answer: `
            <ol>
                <li>Very easy to learn and use.</li>
                <li>Keeps code simple, readable, clear, and reusable.</li>
                <li>Easy animations and transitions in one line.</li>
                <li>Simple CSS-style selectors like <code>$("#sar")</code> instead of <code>document.getElementById("sar")</code>.</li>
                <li>Easy AJAX requests and cross-browser support.</li>
                <li>Fast DOM manipulation and huge plugin ecosystem.</li>
            </ol>
        `
    },
    {
        category: "Basics",
        question: "What is the exact difference between window.onload and $(document).ready()?",
        answer: `
            <div class="edit_image"><img src="images/jQuery_load.png" class="img-fluid" alt="window.onload vs document.ready"></div>
        `
    },
    {
        category: "Basics",
        question: "What is the $() function in the jQuery library?",
        answer: `
            <div class="edit_image"><img src="images/jQuery_dollar.png" class="img-fluid" alt="$() function"></div>
        `
    },
    {
        category: "Traversing",
        question: "Can you tell something about jQuery each() method?",
        answer: `
            <p>The <code>.each()</code> method iterates over a jQuery collection of DOM elements (or <code>$.each()</code> iterates over arrays/objects), executing a callback for each item with <code>index</code> and <code>element</code>.</p>
<pre class="code-block"><code>// Iterate over DOM elements
$("li").each(function (index, element) {
    console.log(index + ": " + $(this).text());
});

// Iterate over JS array/object
$.each(["HTML", "CSS", "jQuery"], function (i, val) {
    console.log(i, val);
});</code></pre>
        `
    },
    {
        category: "Plugins & Misc",
        question: "Describe jQuery Connect in brief. Also, list its uses.",
        answer: `
            <div class="edit_image"><img src="images/jQuery_connect.png" class="img-fluid" alt="jQuery Connect"></div>
        `
    },
    {
        category: "Plugins & Misc",
        question: "What is jQuery Mobile or mobile-first app?",
        answer: `
            <div class="edit_image"><img src="images/jQuery_mobile_first.png" class="img-fluid" alt="jQuery Mobile"></div>
        `
    },
    {
        category: "Selectors",
        question: "What is the significance of jQuery .length?",
        answer: `
            <div class="edit_image"><img src="images/jQuery_length.png" class="img-fluid" alt="jQuery length"></div>
        `
    },
    {
        category: "Effects & CSS",
        question: "What is the purpose of jQuery's delay() method? Can you use it across browsers?",
        answer: `
            <div class="edit_image"><img src="images/jQuery_delay.png" class="img-fluid" alt="jQuery delay"></div>
        `
    },
    {
        category: "Basics",
        question: "Explain jQuery noConflict().",
        answer: `
            <div class="edit_image"><img src="images/jQuery_confilict.png" class="img-fluid" alt="jQuery noConflict"></div>
        `
    },
    {
        category: "Plugins & Misc",
        question: "What is a jQuery DataTable plug-in? Define plugin and how to use a jQuery plug-in?",
        answer: `
            <div class="edit_image"><img src="images/jQuery_plugin.png" class="img-fluid" alt="jQuery plugin 1"></div>
            <div class="edit_image"><img src="images/jQuery_plugin2.png" class="img-fluid" alt="jQuery plugin 2"></div>
            <div class="link text-center my-2">
                <a href="https://www.youtube.com/watch?v=wFKVd8wnhyc" target="_blank">How to implement plugin (YouTube)</a> |
                <a href="https://www.bestjquery.com/" target="_blank">bestjquery.com Plugins</a>
            </div>
            <p class="fw-bold">Steps to apply a plugin:</p>
            <ol>
                <li>Add jQuery file (<code>jquery.js</code>) in the HTML page first.</li>
                <li>Add the jQuery plugin JS &amp; CSS files (gallery, slider, DataTable, validation) below jQuery.</li>
                <li>Select the target HTML element and call the plugin function with options/parameters inside <code>{ ... }</code>.</li>
            </ol>
        `
    },
    {
        category: "Events",
        question: "Distinguish between bind(), live(), on() and delegate() functions in jQuery.",
        answer: `
            <ol>
                <li><code>bind()</code> attaches events only to currently existing elements, whereas <code>live()</code>, <code>delegate()</code>, and <code>on()</code> handle both current and dynamically added future elements.</li>
                <li><code>live()</code> was deprecated in 1.7 and removed in 1.9; <code>on()</code> is the unified modern standard replacing <code>bind</code>, <code>live</code>, and <code>delegate</code>.</li>
                <li>Syntax of <code>on()</code> for delegation: <code>$(document).on("click", ".btn", function() { ... });</code></li>
            </ol>
            <div class="edit_image"><img src="images/bindvslive.png" class="img-fluid" alt="bind vs live"></div>
            <div class="edit_image"><img src="images/jQuery_live_bind.png" class="img-fluid" alt="live vs bind"></div>
        `
    },
    {
        category: "Basics",
        question: "Distinguish between jquery.min.js and jquery.js.",
        answer: `
            <div class="edit_image"><img src="images/jQuery_min.png" class="img-fluid" alt="min.js vs js"></div>
        `
    },
    {
        category: "Selectors",
        question: "In jQuery, what is the difference between $(this) and this?",
        answer: `
            <div class="edit_image"><img src="images/jQuery_this.png" class="img-fluid" alt="$(this) vs this"></div>
            <div class="link"><a href="https://www.youtube.com/watch?v=TBVpCKNuPtw" target="_blank">Refer link</a></div>
        `
    },
    {
        category: "AJAX",
        question: "Explain ajaxStart(), ajaxStop() functions and the benefits of jQuery Ajax techniques.",
        answer: `
            <div class="edit_image"><img src="images/jQuery_ajaxStart.png" class="img-fluid" alt="ajaxStart and ajaxStop"></div>
            <div class="edit_image"><img src="images/jQuery_ajaxTecknique.png" class="img-fluid" alt="jQuery Ajax benefits"></div>
        `
    },
    {
        category: "AJAX",
        question: "What is the purpose of jQuery's serialize() method? Define $.get() and $.post().",
        answer: `
            <div class="edit_image"><img src="images/jQuery_serialize.png" class="img-fluid" alt="serialize method"></div>
            <div class="edit_image"><img src="images/jQuery_ajaxAll.png" class="img-fluid" alt="get and post"></div>
            <div class="link"><a href="https://www.youtube.com/watch?v=wUbt_LCXx2o" target="_blank">Refer link for understanding</a></div>
        `
    },
    {
        category: "AJAX",
        question: "How to perform jQuery AJAX requests?",
        answer: `
            <div class="edit_image"><img src="images/jQuery_ajaxRequest.png" class="img-fluid" alt="jQuery AJAX request"></div>
        `
    },
    {
        category: "Selectors",
        question: "What does $('div#firstDiv, div.firstDiv, ol#items > [name$=\"firstDiv\"]') select?",
        answer: `
            <div class="edit_image"><img src="images/jQuery_code.png" class="img-fluid" alt="Selector explanation"></div>
        `
    },
    {
        category: "Plugins & Misc",
        question: "Write jQuery / JS code to create and delete cookies from the browser.",
        answer: `
            <div class="edit_image"><img src="images/jQuery_cookies.png" class="img-fluid" alt="jQuery cookies"></div>
        `
    },
    {
        category: "DOM & Methods",
        question: "jQuery all methods, DOM & window methods, and get/set methods.",
        answer: `
            <div class="edit_image"><img src="images/jQueryMethods.png" class="img-fluid" alt="All jQuery methods"></div>
            <div class="edit_image"><img src="images/jQuery_DOM_WINDOW_selectors.png" class="img-fluid" alt="DOM and window methods"></div>
            <div class="edit_image"><img src="images/jQuery_get_set.png" class="img-fluid" alt="Get and Set methods"></div>
        `
    },
    {
        category: "Selectors",
        question: "Basic selectors and type selectors in jQuery.",
        answer: `
            <div class="edit_image"><img src="images/jQuery_basic_type.png" class="img-fluid" alt="Basic and type selectors"></div>
        `
    },
    {
        category: "Traversing",
        question: "Write jQuery traversing methods.",
        answer: `
            <div class="edit_image"><img src="images/jQuery_traverseringMethods.png" class="img-fluid" alt="Traversing methods"></div>
        `
    },

    // ====== NEWLY ADDED IMPORTANT JQUERY INTERVIEW QUESTIONS ======

    {
        category: "DOM & Methods",
        question: "What is the difference between .prop() and .attr() in jQuery?",
        answer: `
            <ul>
                <li><strong class="text-info">.attr():</strong> Reads/sets the initial <strong>HTML attribute</strong> from markup (e.g., <code>href</code>, <code>src</code>, <code>alt</code>).</li>
                <li><strong class="text-info">.prop():</strong> Reads/sets the current live <strong>DOM property</strong> state — always use <code>.prop()</code> for boolean states like <code>checked</code>, <code>disabled</code>, <code>selected</code>!</li>
            </ul>
<pre class="code-block"><code>$("#agreeCheckbox").prop("checked");       // returns true or false
$("#agreeCheckbox").prop("checked", true); // checks the box</code></pre>
        `
    },
    {
        category: "DOM & Methods",
        question: "What is the difference between .empty(), .remove(), and .detach() in jQuery?",
        answer: `
            <ul>
                <li><strong class="text-info">.empty():</strong> Deletes only the <strong>child elements/content</strong> inside the selected element (keeps the parent container).</li>
                <li><strong class="text-info">.remove():</strong> Removes the element itself AND its children, along with all attached jQuery data and event handlers.</li>
                <li><strong class="text-info">.detach():</strong> Same as <code>.remove()</code>, EXCEPT it <strong>preserves</strong> all bound events and jQuery data so you can re-insert the element later cleanly.</li>
            </ul>
        `
    },
    {
        category: "DOM & Methods",
        question: "What is the difference between .html(), .text(), and .val() in jQuery?",
        answer: `
            <ul>
                <li><strong class="text-info">.html():</strong> Gets/sets HTML markup including tags inside an element (like <code>innerHTML</code>).</li>
                <li><strong class="text-info">.text():</strong> Gets/sets plain text only (strips/escapes HTML tags, like <code>textContent</code>).</li>
                <li><strong class="text-info">.val():</strong> Gets/sets the value of form input elements (<code>&lt;input&gt;</code>, <code>&lt;select&gt;</code>, <code>&lt;textarea&gt;</code>).</li>
            </ul>
        `
    },
    {
        category: "Traversing",
        question: "What is the difference between parent(), parents(), and closest() in jQuery?",
        answer: `
            <ul>
                <li><strong class="text-info">.parent():</strong> Travels only <strong>one level up</strong> to the immediate parent element.</li>
                <li><strong class="text-info">.parents(selector):</strong> Travels all the way up to <code>&lt;html&gt;</code> and returns <strong>ALL</strong> matching ancestor elements.</li>
                <li><strong class="text-info">.closest(selector):</strong> Starts from the element itself and travels up, stopping at the <strong>FIRST</strong> matching ancestor (best for event handling).</li>
            </ul>
        `
    }
];