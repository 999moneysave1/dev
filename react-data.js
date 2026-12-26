var PAGE_CONFIG = {
    title: "React.js Interview Q&A",
    subtitle: "Components, Hooks, State Management, Redux, Routing & Performance Optimization",
    activeNav: "index.html"
};

var QA_DATA = [
    {
        category: "Basics",
        question: "What are the limitaions of React? Is React use HTML? UI(User Interface) and Single Page Application(SPA). How to open the react app on the browser.",
        answer: `
            <p>The few limitations of React are as given below:</p>
            <ul>
                <li>React is just a library. It is not a complete framework.</li>
                <li>It has a huge library which takes time to understand.</li>
                <li>It may be difficult for the new programmers to understand code.</li>
                <li>React uses JSX where in both HTML and JavaScript are written together so it becomes a bit confusing to
                    understand the coding for the beginner and JSX is not understood by the browsers so we need to convert this
                    into JavaScript object using JSX transformer Babel.</li>
                <li>We also need to learn about Web-pack used to build the application and NPM to run the React application. So,
                    we need to learn so many things to resolve the errors if occur.</li>
                <li>React does not have things inbuilt like Angular, we need to include other external files to perform routing
                    but not in Angular.</li>
            </ul>
            <p class="fw-bold">Q. UI (User Interface) and Single Page Application (SPA).</p>
            <div class="edit_image">
                <img src="images/npm_spa_package.png" class="img-fluid" alt="NPM SPA Package">
            </div>
            <h5 class="text-center bg-primary text-white py-2 rounded mt-3">How to open the react app on the browser.</h5>
            <div class="edit_image">
                <img src="images/react/open_code.png" class="img-fluid" alt="Open React app">
            </div>
        `
    },
    {
        category: "Basics",
        question: "What is React Fragment and its advantages?",
        answer: `
            <div class="edit_image">
                <img src="images/fragment1.png" class="img-fluid" alt="Fragment example 1">
            </div>
            <div class="edit_image">
                <img src="images/fragment.png" class="img-fluid" alt="Fragment example 2">
            </div>
            <p>
                Here, you can see that it is creating extra div called node(parent div) that can create issue while
                using grid and flex in css3. To avoid this extra node, we use fragment (<code>&lt;&gt;...&lt;/&gt;</code> or <code>&lt;React.Fragment&gt;</code>).
            </p>
        `
    },
    {
        category: "Hooks",
        question: "What is difference between useState and useEffect?",
        answer: `
            <p>
                <code>useState</code> allows functional components to have state, like <code>this.state</code> in class components.<br>
                <code>useEffect</code> allows functional components to have lifecycle methods (such as <code>componentDidMount</code>,
                <code>componentDidUpdate</code> and <code>componentWillUnmount</code>) in one single API.
            </p>
        `
    },
    {
        category: "Basics",
        question: "Define virtual dom.",
        answer: `
            <p>
                React keeps a lightweight representation of the real DOM in the memory, and that is known as the virtual DOM.
                When the state of an object changes, the virtual DOM changes only that object in the real DOM, rather than
                updating all the objects.
            </p>
        `
    },
    {
        category: "Basics",
        question: "Define React and its advantage?",
        answer: `
            <p>
                React is a front-end and open-source JavaScript library which is used to make user
                interfaces as fast as possible. In React, it renders the only page or content we make changes with the
                help of virtual DOM and feels like the entire website is on a single page. It is helpful in building complex and
                reusable user interface(UI) components of mobile and web applications as it follows the component-based approach.
            </p>
        `
    },
    {
        category: "Basics",
        question: "How React is different from Angular js or Why use React instead of other frameworks, like Angular?",
        answer: `
            <p>
                MVC is a design pattern that separate an application into three logical components and those components
                are Model, View and Controller.
            </p>
            <ol>
                <li>React uses a view of MVC but Angular is made complete of MVC</li>
                <li>React uses virtual DOM but Angular uses actual DOM</li>
                <li>React has one-way Data binding but Angular has two-way data binding.</li>
                <li>React uses JSX but Angular uses Type Script which is the super set of JavaScript.</li>
                <li>React has server side rendering support (with frameworks/SSR) whereas Angular originally focused on client side rendering.</li>
            </ol>
            <div class="edit_image">
                <img src="images/React_otherframework.png" class="img-fluid" alt="React vs other frameworks">
            </div>
        `
    },
    {
        category: "State & Props",
        question: "Define props, state, useState and event in React? Why should not update the state directly? Is setState() is asynchronous, if yes then is there any callback for setState() method? How to update the state of a component?",
        answer: `
            <p>
                Props is the shorthand for Properties in React. It is used to transfer the data
                from parent to child component.<br>
                In order to pass the data from parent to child, we have to pass the data in parent component that you want
                to send like <code>&lt;User name={"sarfraz"} /&gt;</code> in parent component and to receive it in child component we will go to child
                component and write props under the parenthesis of User component like <code>function User(props)</code> and then write
                <code>console.log(props.name)</code> (here we can take any name instead of props) or under div like <code>&lt;div&gt;&lt;h2&gt;{props.name}&lt;/h2&gt;&lt;/div&gt;</code>.
            </p>
            <p>
                States are the heart of React components. States are the source of data and must be kept as simple as
                possible. Basically, states are the objects which determine components rendering and behavior. They are
                accessed via <code>this.state</code> in class components or <code>useState()</code> in functional components.
            </p>
            <ol>
                <li>State can be updated/changed/mutable but props are not.</li>
                <li>State does not allow to pass the data from parent to child directly (it holds the data in the component itself)
                    but props does allow to transfer the data from parent to child as arguments.</li>
                <li>State cannot be inside a pure stateless component without hooks, whereas props can be passed to stateless components.</li>
                <li>Props make component reusable, while state manages internal component data.</li>
                <li>Props are external and controlled by whatever renders the component whereas The state is internal and
                    controlled by the React component itself.</li>
            </ol>
            <p>We can update the State of a class component using <code>this.setState()</code> method (which is asynchronous and takes a callback as its 2nd argument: <code>this.setState({ count: 1 }, () =&gt; console.log("Updated"))</code>). Never mutate state directly because React won't trigger a re-render.</p>
            <div class="edit_image">
                <img src="images/useState.png" class="img-fluid" alt="useState in React">
            </div>
        `
    },
    {
        category: "Hooks",
        question: "What is Hooks in React, sideEffect, synthetic event and useEffect?",
        answer: `
            <h5 class="text-center text-info">HOOKS</h5>
            <p>
                Hooks are a new addition in React 16.8. They let you use state and other React features without writing a class.<br>
                We know that when we use class components we have various inbuilt features such as state,
                life-cycle-methods, pure component, ref etc. But, these features are not available in functional
                components by default and to use them we use Hooks such as <code>useState</code> to use state in functional component,
                <code>useEffect</code> to use life-cycle-methods in functional component, <code>React.memo</code> for pure component and <code>useRef</code> for ref etc.
            </p>
            <h5 class="text-center text-info">useEffect</h5>
            <p>
                <code>useEffect</code> is a hook used in a function component to avail the features of life cycle methods. In
                another word, all life cycle methods are under one hook called <code>useEffect</code>.
                <code>useEffect</code> runs after every render which means any changes we made in the component will re-run the useEffect.<br>
                We use useEffect when we have to perform any task or run any function after render (API calls, timers, subscriptions).<br>
                Since useEffect is used for all life cycle methods, it will render when we mount, update the state, or pass props. We can use array dependencies as second
                parameter to stop unnecessary re-running.<br>
                We pass any state or props in array dependencies that we want to watch, and <code>useEffect</code> covers all the three phases of
                life-cycle-methods: mounting, updating and unmounting.<br>
                In order to use useEffect, we need to import it: <code>import React, { useEffect } from 'react'</code> (or write <code>React.useEffect()</code>).
            </p>
            <div class="edit_image">
                <img src="images/useEffect.png" class="img-fluid" alt="useEffect">
            </div>
            <div class="edit_image">
                <img src="images/sideEffect_synthetic_event.png" class="img-fluid" alt="Side effect and synthetic event">
            </div>
        `
    },
    {
        category: "Components",
        question: "Define functional and class component. How to create component in React?",
        answer: `
            <p><strong>Class Components Vs Functional Components</strong></p>
            <ul>
                <li>Class component holds state and life cycle methods by default (<code>this.state</code>, <code>componentDidMount</code>, etc.).</li>
                <li>Functional component is simple, easy to understand, and uses Hooks (<code>useState</code>, <code>useEffect</code>) for state &amp; lifecycle features.</li>
                <li>Class component uses <code>render()</code> method and <code>this</code> keyword; Functional component is a plain JS function returning JSX.</li>
            </ul>
            <div class="edit_image">
                <img src="images/all_components.png" class="img-fluid" alt="All components">
            </div>
        `
    },
    {
        category: "Components",
        question: "Explain life cycle methods.",
        answer: `
            <div class="edit_image">
                <img src="images/life_cycle_method.png" class="img-fluid" alt="Lifecycle methods">
            </div>
        `
    },
    {
        category: "Basics",
        question: "React features. Why do we use map not for loop in React?",
        answer: `
            <div class="edit_image">
                <img src="images/react_feature.png" class="img-fluid" alt="React features">
            </div>
            <div class="edit_image">
                <img src="images/why_map.png" class="img-fluid" alt="Why map not for loop">
            </div>
        `
    },
    {
        category: "State & Props",
        question: "Difference between props and state?",
        answer: `
            <div class="edit_image">
                <img src="images/stateVsprop.png" class="img-fluid" alt="State vs Props">
            </div>
        `
    },
    {
        category: "Setup & Styling",
        question: "How to iterate an array and array of object. How to apply bootstrap in react?",
        answer: `
            <div class="edit_image">
                <img src="images/iterateArray.png" class="img-fluid" alt="Iterate array">
            </div>
            <p class="text-danger text-center fw-bold mt-3">Way to apply bootstrap in react</p>
            <ul>
                <li class="text-info"><a href="https://getbootstrap.com/docs/5.3/getting-started/introduction/" target="_blank">Click on the link</a></li>
                <li class="text-info">Add style link under <code>public &gt; index.html &gt; after title</code>:</li>
            </ul>
<pre class="code-block"><code>&lt;link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
  rel="stylesheet"
  integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
  crossorigin="anonymous"&gt;</code></pre>
            <ul>
                <li class="text-info">Add script link under <code>public &gt; index.html &gt; before the closing tag of body</code>:</li>
            </ul>
<pre class="code-block"><code>&lt;script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
  integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz"
  crossorigin="anonymous"&gt;&lt;/script&gt;</code></pre>
        `
    },
    {
        category: "Redux & Context",
        question: "How to connect React component to Redux? Difference between mapStateToProps and mapDispatchToProps. How can we access a redux store outside a react component? How can we connect multiple middleware to Redux? Define Redux Devtools and its features.",
        answer: `
            <div class="edit_image">
                <img src="images/connect_redux.png" class="img-fluid" alt="Connect Redux">
            </div>
            <p>
                Devtools are used to track redux action, reducer, state and test cases. In order to implement it
                we need to download the extension of redux devtools in chrome by searching it inside
                google.com and once it is installed check if installed properly. When we right click we will see
                redux devtools. Go to devtools and open it to left/bottom/right.<br>
                Now, go to the store component or where we have created the store and add a piece of code as a second
                argument because first argument will be our root reducer.<br>
                Now, we will see the output of the code and when we update the state with button click or any
                event handler, we will be able to see the updated state, action in the dev tools. We will also be able
                to see the test cases created by redux under test tab. It is an alternate of console.
            </p>
            <div class="link">
                <a href="https://www.youtube.com/watch?v=rn5GFOmyjKw" target="_blank">Dev Tools Explanation</a>
            </div>
        `
    },
    {
        category: "Redux & Context",
        question: "Context API.",
        answer: `
            <div class="edit_image">
                <img src="images/contextAPI.png" class="img-fluid" alt="Context API">
            </div>
        `
    },
    {
        category: "Components",
        question: "HOC (Higher Order Component).",
        answer: `
            <p>
                A component that takes another component as props and returns a new component as a result.
                It acts as a container for other components. It helps in keeping components simple and reusable. We use it
                when we have to apply a common logic in multiple components such as authentication checks, logging, or styling.
            </p>
            <div class="edit_image">
                <img src="images/HOC.png" class="img-fluid" alt="Higher Order Component">
            </div>
        `
    },
    {
        category: "Basics",
        question: "Difference between Real DOM and Virtual DOM and Why can’t browsers read JSX?",
        answer: `
            <p>
                Browsers can only read JavaScript objects, and JSX is not a regular JavaScript object. Thus to enable a
                browser to read JSX, first we need to transform JSX file into a JavaScript object using JSX transformers like
                Babel and then pass it to the browser.
            </p>
            <p><strong>Real DOM Vs Virtual DOM:</strong></p>
            <ol>
                <li>Real DOM updates slow. Virtual DOM updates faster.</li>
                <li>Real DOM can directly update HTML. Virtual DOM can't directly update HTML (it diffs first).</li>
                <li>Real DOM creates a new DOM if element updates. Virtual DOM updates only the changed node.</li>
                <li>Real DOM manipulation is very expensive. Virtual DOM manipulation is lightweight.</li>
                <li>Real DOM causes layout/reflow overhead. Virtual DOM minimizes unnecessary DOM operations.</li>
            </ol>
        `
    },
    {
        category: "Hooks",
        question: "What do you understand by refs in React?",
        answer: `
            <div class="edit_image">
                <img src="images/ref.png" class="img-fluid" alt="Refs in React">
            </div>
        `
    },
    {
        category: "Forms",
        question: "What do you know about controlled and uncontrolled components? How to handle form if we have passed null or object in useState?",
        answer: `
            <div class="edit_image">
                <img src="images/controlled_componet.png" class="img-fluid" alt="Controlled vs Uncontrolled components">
            </div>
        `
    },
    {
        category: "Performance",
        question: "What are Pure Components and useMemo?",
        answer: `
            <div class="edit_image">
                <img src="images/pure_component.png" class="img-fluid" alt="Pure components and useMemo">
            </div>
        `
    },
    {
        category: "Routing",
        question: "What is React Router or Routing and Why do we need React Router and how to implement it?",
        answer: `
            <div class="edit_image">
                <img src="images/routing.png" class="img-fluid" alt="React Routing">
            </div>
        `
    },
    {
        category: "Basics",
        question: "Explain how lists work in React OR DYNAMIC ROUTING? Why is there a need for using keys in Lists? Each child in a list should have a unique “key” prop. Explain this.",
        answer: `
            <div class="edit_image">
                <img src="images/list_react.png" class="img-fluid" alt="Lists and keys in React">
            </div>
        `
    },
    {
        category: "Routing",
        question: "What is useNavigate / useNavigation? Which hook will you use to navigate on button click and function call? Define searchParams.",
        answer: `
            <div class="edit_image">
                <img src="images/useNavigation_useParam.png" class="img-fluid" alt="useNavigate and searchParams">
            </div>
        `
    },
    {
        category: "Setup & Styling",
        question: "How do you style React components? Define styled component and CSS modules in React.",
        answer: `
            <div class="edit_image">
                <img src="images/style_react.png" class="img-fluid" alt="Style React components">
            </div>
            <div class="edit_image">
                <img src="images/module_react.png" class="img-fluid" alt="CSS Modules in React">
            </div>
        `
    },
    {
        category: "Redux & Context",
        question: "What is Flux? How is Redux different from Flux?",
        answer: `
            <div class="edit_image">
                <img src="images/flux.png" class="img-fluid" alt="Flux vs Redux">
            </div>
        `
    },
    {
        category: "Redux & Context",
        question: "What is Redux (State Management System) and What are the components of Redux and Define Redux Principle? Describe basic data flow in Redux. How to transfer data from parent to grand child or grand child to parent directly?",
        answer: `
            <div class="edit_image">
                <img src="images/Redux.png" class="img-fluid" alt="Redux data flow">
            </div>
        `
    },
    {
        category: "Redux & Context",
        question: "Why do we have multiple reducers in Redux and why is a reducer a pure function? Why is state immutable?",
        answer: `
            <div class="edit_image">
                <img src="images/why_reducer.png" class="img-fluid" alt="Why reducer is pure">
            </div>
        `
    },
    {
        category: "Redux & Context",
        question: "Redux middleware and difference between Redux thunk and saga.",
        answer: `
            <div class="edit_image">
                <img src="images/middleware.png" class="img-fluid" alt="Redux Middleware Thunk vs Saga">
            </div>
        `
    },
    {
        category: "Performance",
        question: "Define PWA and how to make Progressive Web Apps and define service worker.",
        answer: `
            <p>
                Progressive rendering is a technique used to improve the performance of a web-page so that web page
                can display as quickly as possible. It means rendering high priority components first and low priority components later.
            </p>
            <p>
                <strong>Client-Side Rendering (CSR):</strong> It means rendering pages directly in the browser using JavaScript.
                All logic, data fetching, templating and routing are handled on the client/browser rather than the server.
            </p>
            <div class="edit_image">
                <img src="images/PWA.png" class="img-fluid" alt="PWA and Service Worker">
            </div>
        `
    },
    {
        category: "Components",
        question: "Difference between Stateful and stateless component.",
        answer: `
            <p><strong>STATEFUL Vs STATELESS</strong></p>
            <ul>
                <li>Stateful components are those components in which we use or define state (whether class or functional with <code>useState</code>). Stateless components do not manage their own state.</li>
                <li>Class components were traditionally called Stateful and simple presentation functional components were called Stateless.</li>
                <li>Stateful components can handle lifecycle logic and complex updates; Stateless components simply receive <code>props</code> and render UI.</li>
            </ul>
        `
    },
    {
        category: "Basics",
        question: "What is an arrow function and how is it used in React?",
        answer: `
            <div class="edit_image">
                <img src="images/arrow_react.png" class="img-fluid" alt="Arrow function in React">
            </div>
        `
    },
    {
        category: "Components",
        question: "What is binding event handlers in React?",
        answer: `
            <p>
                Binding event handlers in React ensures that whenever an event is triggered, the <code>this</code> keyword inside the handler function refers to the component instance properly (mostly needed in class components, or avoided by using arrow functions).
            </p>
        `
    },
    {
        category: "Performance",
        question: "Server and client side rendering in React. How to use server side rendering in React?",
        answer: `
            <div class="edit_image">
                <img src="images/serverside_rendering.png" class="img-fluid" alt="SSR vs CSR in React">
            </div>
        `
    },
    {
        category: "Components",
        question: "React render method.",
        answer: `
            <div class="edit_image">
                <img src="images/react_render.png" class="img-fluid" alt="React render method">
            </div>
        `
    },
    {
        category: "Components",
        question: "How to embed two components into one.",
        answer: `
            <div class="edit_image">
                <img src="images/embed_two_component.png" class="img-fluid" alt="Embed two components">
            </div>
        `
    },
    {
        category: "Routing",
        question: "useParams in React.",
        answer: `
            <div class="edit_image">
                <img src="images/param.png" class="img-fluid" alt="useParams in React">
            </div>
        `
    },
    {
        category: "Hooks",
        question: "Explain the difference between useState and useRef hooks?",
        answer: `
            <div class="edit_image">
                <img src="images/useRefVsuseEstate.png" class="img-fluid" alt="useState vs useRef">
            </div>
        `
    },
    {
        category: "Components",
        question: "Error boundaries in React?",
        answer: `
            <div class="edit_image">
                <img src="images/erroboundaryReady.png" class="img-fluid" alt="Error Boundaries">
            </div>
        `
    },
    {
        category: "Hooks",
        question: "Difference between useState and useReducer?",
        answer: `
            <p>
                <code>useState</code> is a basic Hook for managing simple state transformation, and <code>useReducer</code> is an additional
                Hook for managing more complex state logic.<br>
                <code>useState</code> is great for small/simple state (boolean, number, string), while <code>useReducer</code> is ideal for complex objects, arrays, or multiple sub-values where next state depends on previous state.
            </p>
            <h5 class="text-center text-info">useReducer()</h5>
            <p>
                <code>useReducer</code> returns an array of two elements: <code>state</code> and <code>dispatch</code> method.
                <code>dispatch</code> triggers actions inside the reducer function to update the state.<br>
                <code>useReducer</code> takes two arguments: First is <code>reducer</code> function and second is <code>initialData</code>.
            </p>
            <p class="text-center fw-bold"><code>const [state, dispatch] = useReducer(reducer, initialData);</code></p>
            <div class="edit_image">
                <img src="images/useReducer.png" class="img-fluid" alt="useReducer">
            </div>
        `
    },
    {
        category: "Hooks",
        question: "How to use componentWillMount(), componentDidUpdate(), componentWillUnmount() in React Hooks?",
        answer: `
            <div class="edit_image">
                <img src="images/componendDidMount.png" class="img-fluid" alt="Lifecycle in Hooks">
            </div>
        `
    },
    {
        category: "Basics",
        question: "How to iterate array of object?",
        answer: `
            <div class="edit_image">
                <img src="images/objectOfArray.png" class="img-fluid" alt="Iterate array of objects">
            </div>
        `
    },
    {
        category: "Routing",
        question: "How to show header and footer in all the pages or on particular page?",
        answer: `
            <p>If we have to show the header and footer in all the pages, go to <code>App.js</code> and do as shown below:</p>
            <div class="edit_image">
                <img src="images/php/react_header.png" class="img-fluid" alt="Header footer in App.js">
            </div>
            <p>If we want to show any component on any particular page, we will not call that component globally in <code>App.js</code>. We will import the component only on the page where we want to display it.</p>
        `
    },
    {
        category: "Setup & Styling",
        question: "How to add fonts, social icons, favicon, bootstrap and change the title in React application?",
        answer: `
            <p class="text-center bg-primary text-white py-2 rounded">We need to go to index.html under public folder to add title, bootstrap, fonts, social icons and favicon</p>
            <ul>
                <li>Step 1: Visit <a href="https://fonts.google.com/" target="_blank">https://fonts.google.com/</a></li>
                <li>Step 2: Search the fonts you want (e.g. Josefin Sans, Varela Round) and copy the <code>&lt;link&gt;</code> tag and paste it inside <code>&lt;head&gt;</code> in <code>public/index.html</code>.</li>
            </ul>
            <div class="edit_image">
                <img src="images/react/font_image.png" class="img-fluid" alt="Add fonts in React">
            </div>
        `
    },
    {
        category: "Setup & Styling",
        question: "How to add images in react or where to keep it?",
        answer: `
            <ul>
                <li>We can keep static images under the <code>public</code> folder (e.g. <code>public/images/</code>) and access them with <code>/images/pic.png</code>, OR keep them in <code>src/assets/</code> and <code>import img from './assets/pic.png'</code>.</li>
            </ul>
            <div class="edit_image">
                <img src="images/react/image.png" class="img-fluid" alt="Images in React">
            </div>
        `
    },
    {
        category: "Routing",
        question: "How to create routes or how to set home as default in react? How to use react-router-dom?",
        answer: `
            <div class="edit_image">
                <img src="images/react/router.png" class="img-fluid" alt="React Router DOM">
            </div>
        `
    },
    {
        category: "Routing",
        question: "How to create active link in react?",
        answer: `
            <div class="edit_image">
                <img src="images/react/active_linl.png" class="img-fluid" alt="Active Link in React">
            </div>
        `
    },
    {
        category: "Routing",
        question: "Difference among Route, Link and NavLink",
        answer: `
            <p>
                <strong>Routes:</strong> Used to define the path such as <code>http://localhost:3000/blog</code> in <code>App.js</code> using <code>react-router-dom</code>.<br>
                <strong>Link:</strong> Replaces HTML <code>&lt;a href&gt;</code> with <code>&lt;Link to="..."&gt;</code> so navigating between pages does NOT refresh the browser.<br>
                <strong>NavLink:</strong> Same as <code>Link</code>, but automatically applies an <code>active</code> class/style to the currently active route.
            </p>
            <div class="edit_image">
                <img src="images/react/link.png" class="img-fluid" alt="Route Link NavLink">
            </div>
        `
    },
    {
        category: "Components",
        question: "Define Conditional rendering in react or how to show different page for user and guest (register/login vs main page).",
        answer: `
            <div class="edit_image">
                <img src="images/react/conditional_rendering.png" class="img-fluid" alt="Conditional rendering">
            </div>
        `
    },
    {
        category: "Setup & Styling",
        question: "How to add js code and css code in react.",
        answer: `
            <div class="edit_image">
                <img src="images/react/js_css.png" class="img-fluid" alt="JS and CSS in React">
            </div>
        `
    },
    {
        category: "Basics",
        question: "Why do we use jsx instead of js in react?",
        answer: `
            <p>
                We use <code>.jsx</code> instead of <code>.js</code> (like <code>Home.jsx</code>, <code>Blog.jsx</code>) because it enables Emmet abbreviations automatically in VS Code and clearly indicates the file contains JSX markup (required by default in modern tools like Vite).
            </p>
            <div class="edit_image">
                <img src="images/react/jsx.png" class="img-fluid" alt="JSX vs JS">
            </div>
            <div class="link">
                <a href="https://www.youtube.com/watch?v=Kg0akddZflk" target="_blank">Visit youtube video for more details</a>
            </div>
        `
    },
    {
        category: "API & Data",
        question: "How to fetch data from JSON format and display in the frontend in react?",
        answer: `
            <div class="edit_image">
                <a class="btn btn-outline-info" href="JSON.html" target="_blank">Open JSON PDF DOCUMENT</a>
            </div>
        `
    },
    {
        category: "Setup & Styling",
        question: "How to create folder for frontend and backend. How should be the file structure to create react application?",
        answer: `
            <div class="edit_image">
                <img src="images/react/fiel_decoration.png" class="img-fluid" alt="React file structure">
            </div>
        `
    },
    {
        category: "Setup & Styling",
        question: "How to add animation navbar list items if transition does not work? How to add animation in active class?",
        answer: `
            <div class="edit_image">
                <img src="images/react/active_class.png" class="img-fluid" alt="Active class animation">
            </div>
        `
    },
    {
        category: "API & Data",
        question: "How to display data by id or how to display the data on a single page when we click on that particular data?",
        answer: `
            <p class="text-center bg-primary text-white py-2 rounded">
                To display data by id we need to use <code>useParams</code> hook on the component rendered on the dynamic route.
            </p>
            <div class="edit_image">
                <img src="images/react/fetch_byid.png" class="img-fluid" alt="Fetch by ID">
            </div>
        `
    },
    {
        category: "API & Data",
        question: "Define AXIOS in react.",
        answer: `
            <p>
                Axios is a promise-based HTTP client library for React/JavaScript used to make external API requests (GET, POST, PUT, DELETE) to a backend server or database (MySQL, MongoDB, Node, PHP).
            </p>
            <ul>
                <li><strong>Why Axios is often preferred over <code>fetch()</code>:</strong></li>
                <li>Automatically transforms response data into JSON (no need for extra <code>res.json()</code> step).</li>
                <li>Automatically rejects/throws error on HTTP error codes like 404 or 500.</li>
                <li>Supports <strong>Interceptors</strong> (easy to attach JWT tokens globally) and request timeouts.</li>
                <li>Shorter syntax: <code>axios.get(url)</code>, <code>axios.post(url, data)</code>.</li>
            </ul>
<pre class="code-block"><code>import axios from "axios";

const getUsers = async () =&gt; {
    try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users");
        console.log(res.data);
    } catch (err) {
        console.error(err);
    }
};</code></pre>
        `
    },
    {
        category: "API & Data",
        question: "How to send form data to phpMyAdmin database if using object in useState? And how to fetch/display it?",
        answer: `
            <div class="edit_image">
                <img src="images/react/usestate_object.png" class="img-fluid" alt="Send form data using useState object">
            </div>
        `
    },
    {
        category: "Setup & Styling",
        question: "How to keep cards with equal margin, height and padding in different screen size? How to change the number of columns/cards in different screen size?",
        answer: `
            <p>Equal height, different number of cards in different screen:</p>
            <audio controls>
                <source src="audio/react equal height n width issuw.mp3" type="audio/ogg">
            </audio>
        `
    },
    {
        category: "Setup & Styling",
        question: "Define styled components.",
        answer: `
            <p class="text-center bg-primary text-white py-2 rounded">Use of Styled Components in React.js</p>
            <p>
                Styled Components is a popular CSS-in-JS library for styling React components. It allows developers to write actual CSS inside JavaScript template literals, creating scoped components.<br>
                <strong>Benefits:</strong> No class name collisions (unique generated class names), dynamic styling via props, automatic critical CSS.
            </p>
            <div class="edit_image">
                <img src="images/react/styled_component.png" class="img-fluid" alt="Styled components">
            </div>
        `
    },

    // ====== NEWLY ADDED IMPORTANT REACT INTERVIEW QUESTIONS ======

    {
        category: "Hooks",
        question: "What is the difference between useMemo, useCallback, and React.memo?",
        answer: `
            <p>All three are used for <strong>Performance Optimization</strong> to avoid unnecessary re-renders or heavy recalculations:</p>
            <ul>
                <li><strong class="text-info">React.memo():</strong> A Higher Order Component that wraps a child component and prevents it from re-rendering if its <code>props</code> have not changed.</li>
                <li><strong class="text-info">useMemo():</strong> Caches (memoizes) the <strong>computed return value</strong> of an expensive function between renders.</li>
                <li><strong class="text-info">useCallback():</strong> Caches (memoizes) the <strong>function definition itself</strong> so a new function reference isn't created on every render (especially useful when passing callbacks to <code>React.memo</code> child components).</li>
            </ul>
<pre class="code-block"><code>const cachedValue = useMemo(() =&gt; heavyCalculation(num), [num]);
const cachedFn = useCallback(() =&gt; handleClick(id), [id]);
export default React.memo(ChildComponent);</code></pre>
        `
    },
    {
        category: "Hooks",
        question: "What is the Cleanup Function in useEffect and why is it important?",
        answer: `
            <p>A cleanup function is a function returned from inside <code>useEffect</code>. React runs it <strong>before re-running the effect</strong> and <strong>when the component unmounts</strong>.</p>
            <p>It prevents <strong>memory leaks</strong> by clearing timers (<code>clearInterval</code>), removing event listeners, or cancelling pending API requests (<code>AbortController</code>).</p>
<pre class="code-block"><code>useEffect(() =&gt; {
    const timer = setInterval(() =&gt; console.log("Running..."), 1000);

    // Cleanup function
    return () =&gt; clearInterval(timer);
}, []);</code></pre>
        `
    },
    {
        category: "Hooks",
        question: "What are Custom Hooks in React? Give an example.",
        answer: `
            <p>A <strong>Custom Hook</strong> is a reusable JavaScript function whose name starts with <code>use</code> (e.g., <code>useFetch</code>, <code>useAuth</code>) and that can call other React Hooks (<code>useState</code>, <code>useEffect</code>) inside it to share stateful logic across multiple components.</p>
<pre class="code-block"><code>// Custom Hook: useFetch.js
import { useState, useEffect } from "react";

export function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() =&gt; {
        fetch(url)
            .then(res =&gt; res.json())
            .then(json =&gt; { setData(json); setLoading(false); });
    }, [url]);

    return { data, loading };
}</code></pre>
        `
    },
    {
        category: "State & Props",
        question: "What is Prop Drilling and how do you avoid it? What is Lifting State Up?",
        answer: `
            <ul>
                <li><strong class="text-info">Prop Drilling:</strong> Passing data through multiple intermediate components that don't actually need the data, just to reach a deeply nested child component (e.g., <code>App &rarr; Layout &rarr; Sidebar &rarr; Profile</code>).</li>
                <li><strong>How to avoid it:</strong> Use <strong>Context API (<code>useContext</code>)</strong>, <strong>Redux Toolkit / Zustand</strong>, or Component Composition (<code>children</code> prop).</li>
                <li><strong class="text-info">Lifting State Up:</strong> When two sibling components need to share and sync the same state, we move that state up to their closest common parent component and pass data/handlers down via props.</li>
            </ul>
        `
    },
    {
        category: "Performance",
        question: "What is Reconciliation and React Fiber?",
        answer: `
            <ul>
                <li><strong class="text-info">Reconciliation:</strong> The diffing process React uses to compare the new Virtual DOM tree with the previous Virtual DOM tree and figure out the minimum number of changes needed in the Real DOM. (This is why unique <code>key</code> props are critical in lists!).</li>
                <li><strong class="text-info">React Fiber:</strong> Introduced in React 16 as the new reconciliation engine. It breaks rendering work into small units ("fibers") so React can pause, prioritize urgent updates (like typing/clicks), and keep the UI smooth without blocking the main thread.</li>
            </ul>
        `
    },
    {
        category: "Performance",
        question: "What is Code Splitting and Lazy Loading in React (React.lazy & Suspense)?",
        answer: `
            <p>By default, React bundles the entire app into one big JS file, slowing down initial load. <strong>Code Splitting</strong> splits the bundle into smaller chunks that load only when needed.</p>
<pre class="code-block"><code>import React, { Suspense, lazy } from "react";

const Dashboard = lazy(() =&gt; import("./Dashboard"));

function App() {
    return (
        &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
            &lt;Dashboard /&gt;
        &lt;/Suspense&gt;
    );
}</code></pre>
        `
    },
    {
        category: "Redux & Context",
        question: "What is Redux Toolkit (RTK) and why is it preferred over classic Redux?",
        answer: `
            <p><strong>Redux Toolkit (RTK)</strong> is the official, modern way to write Redux logic. Classic Redux required lots of boilerplate code (separate action types, action creators, switch-case reducers, manual immutability).</p>
            <ul>
                <li><code>configureStore()</code> automatically sets up Redux DevTools and Thunk middleware.</li>
                <li><code>createSlice()</code> generates actions and reducers together in one file, and uses <strong>Immer</strong> internally so you can write "mutating" syntax like <code>state.count += 1</code> safely.</li>
            </ul>
        `
    },
    {
        category: "Basics",
        question: "What is Vite vs Create React App (CRA), and what are React 18+ key features?",
        answer: `
            <ul>
                <li><strong class="text-info">Vite vs CRA:</strong> Create React App (CRA) is deprecated and slow because it uses Webpack to bundle the entire app before starting. <strong>Vite</strong> (<code>npm create vite@latest</code>) uses native ES Modules for instant server start and ultra-fast Hot Module Replacement (HMR).</li>
                <li><strong class="text-info">React 18+ Key Features:</strong>
                    <ul>
                        <li><strong>Automatic Batching:</strong> Multiple <code>setState</code> calls inside promises/timeouts are batched into a single re-render.</li>
                        <li><strong>Concurrent Hooks:</strong> <code>useTransition</code> and <code>useDeferredValue</code> keep UI responsive during heavy updates.</li>
                        <li><strong>StrictMode:</strong> Double-invokes effects/renders in development mode to help detect side-effect bugs early.</li>
                    </ul>
                </li>
            </ul>
        `
    }
];