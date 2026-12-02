# JavaScript Interview Questions and Answers (Theory)

Answers are written as points you can speak in an interview, with examples where they help.

---

## 1. Basics

### 1. What is JavaScript?
- High-level, interpreted (JIT-compiled in modern engines), dynamically typed language.
- Runs in the browser and on servers (Node.js).
- Single-threaded with a non-blocking, event-driven model.
- Supports multiple styles: object-oriented (prototype-based), functional, and event-driven.
- Core language of the web along with HTML (structure) and CSS (style).

### 2. Is JavaScript compiled or interpreted?
- Traditionally called interpreted, but modern engines like V8 use JIT (Just-In-Time) compilation.
- Code is parsed, compiled to bytecode, and hot code is optimized to machine code at runtime.
- So it behaves as interpreted from the developer's view, but performs near compiled speed.

### 3. What is the difference between Java and JavaScript?
- Unrelated languages with similar names.
- Java: statically typed, class-based, compiled to bytecode, runs on JVM.
- JavaScript: dynamically typed, prototype-based, runs in browser/Node.
- Java is used for backend/Android; JS for web (frontend and backend).

### 4. What is ECMAScript?
- The official specification/standard that JavaScript follows.
- JavaScript is an implementation of ECMAScript.
- ES6 (ES2015) was the major update: `let/const`, arrow functions, classes, promises, modules.
- New versions release yearly (ES2020, ES2021...).

### 5. What are the features of ES6?
- `let` and `const`, arrow functions, template literals
- Destructuring, spread/rest operators, default parameters
- Classes, modules (`import/export`)
- Promises, `Map`/`Set`, `Symbol`, generators, iterators

### 6. What is the difference between `==` and `===`?
- `==` compares values after type coercion (loose equality).
- `===` compares value and type (strict equality).
- Always prefer `===` to avoid surprises.
```js
5 == "5";   // true
5 === "5";  // false
null == undefined;  // true
null === undefined; // false
```

### 7. What is the difference between `null` and `undefined`?
- `undefined`: a variable declared but not assigned; also missing properties/return values.
- `null`: an intentional "no value" assigned by the developer.
- `typeof undefined` is `"undefined"`, `typeof null` is `"object"` (a historical bug).
```js
let a;          // undefined
let b = null;   // null
```

### 8. What is `NaN`? How do you check for it?
- "Not a Number", result of invalid numeric operations; its type is still `number`.
- `NaN !== NaN`, so you can't compare with `===`.
- Use `Number.isNaN(value)` (strict) instead of the global `isNaN()` (which coerces).
```js
Number.isNaN("abc"); // false
isNaN("abc");        // true (coerces)
```

### 9. What are truthy and falsy values?
- Falsy: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`.
- Everything else is truthy, including `"0"`, `[]`, `{}`.
- Used in conditions: `if (value)`.

### 10. What are the data types in JavaScript?
- Primitive (7): `string`, `number`, `bigint`, `boolean`, `undefined`, `null`, `symbol`.
- Non-primitive: `object` (arrays, functions, dates, etc.).
- Primitives are immutable and stored by value; objects are stored by reference.

### 11. Primitive vs reference types?
- Primitives are copied by value; changing the copy doesn't affect the original.
- Objects are copied by reference; both variables point to the same memory.
```js
let a = 1; let b = a; b = 2;   // a is still 1
const o1 = { x: 1 }; const o2 = o1; o2.x = 5; // o1.x is 5
```

### 12. What is type coercion?
- Automatic (implicit) or manual (explicit) conversion between types.
- Implicit happens with operators like `+`, `==`.
- `+` with a string concatenates; other math operators convert to numbers.
```js
"5" + 1;  // "51"
"5" - 1;  // 4
true + 1; // 2
```

### 13. What does `typeof` return? Any quirks?
- Returns a string of the type.
- Quirks: `typeof null` is `"object"`, `typeof []` is `"object"` (use `Array.isArray`), `typeof function(){}` is `"function"`.

### 14. What are template literals?
- Strings in backticks supporting interpolation and multi-line.
```js
const name = "Ravi";
console.log(`Hello ${name}, 2 + 3 = ${2 + 3}`);
```

### 15. What is the difference between `Number()`, `parseInt()`, and `parseFloat()`?
- `Number("42px")` is `NaN` (whole string must be numeric).
- `parseInt("42px")` is `42` (reads until invalid char), takes a radix.
- `parseFloat("3.14abc")` is `3.14`.

### 16. What is BigInt?
- Primitive for integers beyond `Number.MAX_SAFE_INTEGER` (2^53 - 1).
- Created with `n` suffix; can't mix with regular numbers directly.
```js
const big = 12345678901234567890n;
```

### 17. What are Symbols?
- Unique, immutable primitives, often used as hidden/unique object keys.
- Two symbols with the same description are not equal.
```js
const id = Symbol("id");
```

### 18. What are optional chaining (`?.`) and nullish coalescing (`??`)?
- `?.` safely accesses nested properties; returns `undefined` instead of throwing.
- `??` returns the right side only if the left is `null` or `undefined` (unlike `||`, which treats `0` and `""` as falsy).
```js
const city = user?.address?.city ?? "Unknown";
0 || 10;  // 10
0 ?? 10;  // 0
```

### 19. What is the difference between `||` and `??`?
- `||` falls back for any falsy value.
- `??` falls back only for `null`/`undefined`.
- Use `??` when `0`, `""`, or `false` are valid values.

### 20. What is the spread operator vs rest parameter?
- Both use `...`.
- Spread expands an iterable into elements (in calls, arrays, objects).
- Rest collects multiple items into an array (in function parameters, destructuring).
```js
const arr = [...a, ...b];            // spread
const f = (...nums) => nums.length;  // rest
```

### 21. What is destructuring?
- Unpack values from arrays or properties from objects into variables.
```js
const [x, y] = [1, 2];
const { name, age = 18 } = user;
const { address: { city } } = user;  // nested
```

---

## 2. Variables, Scope, Hoisting

### 22. `var` vs `let` vs `const`?
- `var`: function-scoped, hoisted (initialized as `undefined`), can be redeclared and reassigned.
- `let`: block-scoped, hoisted but in temporal dead zone, no redeclaration, can reassign.
- `const`: block-scoped, must initialize, cannot reassign (but object contents can change).
- Best practice: use `const` by default, `let` if needed, avoid `var`.

### 23. What is scope? Types of scope?
- Scope decides where a variable is accessible.
- Global scope, function scope, block scope (`let`/`const`), and module scope.
- Inner scopes can access outer scopes, not the reverse.

### 24. What is the scope chain / lexical scope?
- When a variable is used, JS looks in the current scope, then outward through parent scopes until global.
- Lexical scope means scope is decided by where code is written, not where it is called.
```js
const x = "global";
function outer() {
  const y = "outer";
  function inner() { console.log(x, y); } // finds both via chain
  inner();
}
```

### 25. What is hoisting?
- JS moves declarations to the top of their scope during compilation.
- `var` is hoisted and initialized to `undefined`.
- Function declarations are fully hoisted (callable before definition).
- `let`/`const` are hoisted but not initialized (TDZ).
```js
console.log(a); // undefined
var a = 1;
hello();        // works
function hello() {}
```

### 26. What is the temporal dead zone (TDZ)?
- The time between entering a scope and the `let`/`const` declaration being executed.
- Accessing the variable in that window throws `ReferenceError`.
```js
console.log(x); // ReferenceError
let x = 5;
```

### 27. Function declaration vs function expression?
- Declaration: `function f(){}`, fully hoisted, can be called before definition.
- Expression: `const f = function(){}`, only the variable is hoisted, so calling early fails.

### 28. What is strict mode?
- `"use strict"` enables stricter parsing and error handling.
- Prevents accidental globals, duplicate params, silent failures; `this` in functions is `undefined`.
- ES modules and classes are strict by default.

### 29. What is a global object? What is `window`/`globalThis`?
- Top-level object holding global variables/functions.
- `window` in browsers, `global` in Node, `globalThis` works everywhere.
- Variables declared with `var` at top level become properties of `window`; `let`/`const` don't.

---

## 3. Functions

### 30. What are first-class functions?
- Functions are treated like any other value.
- They can be stored in variables, passed as arguments, and returned from functions.
- This enables callbacks and higher-order functions.

### 31. What is a higher-order function?
- A function that takes a function as an argument or returns one.
- Examples: `map`, `filter`, `reduce`, `setTimeout`, `addEventListener`.
```js
[1, 2, 3].map((n) => n * 2);
```

### 32. What is a callback function?
- A function passed to another function to be executed later.
- Used for async operations and events.
- Too much nesting causes "callback hell", solved by Promises and async/await.

### 33. What is a pure function?
- Same input always gives the same output.
- No side effects (doesn't modify external state or do I/O).
- Easier to test and reason about; core to React and Redux reducers.
```js
const add = (a, b) => a + b;      // pure
let total = 0;
const addTotal = (n) => (total += n); // impure
```

### 34. Arrow function vs regular function?
- Shorter syntax.
- No own `this`; inherits from the surrounding scope.
- No `arguments` object, no `prototype`, can't be used as a constructor with `new`.
- Not suitable as object methods that need their own `this`.

### 35. What is the `arguments` object?
- Array-like object available in regular functions holding all passed arguments.
- Not available in arrow functions; use rest parameters (`...args`) instead.

### 36. What are default parameters?
- Provide fallback values when an argument is `undefined`.
```js
const greet = (name = "Guest") => `Hi ${name}`;
```

### 37. What is an IIFE?
- Immediately Invoked Function Expression, runs as soon as it's defined.
- Creates a private scope, avoiding global pollution.
```js
(function () { const secret = 1; })();
```

### 38. What is recursion? What are its risks?
- A function calling itself with a base case to stop.
- Risk: stack overflow if no base case or too deep.
- Can often be optimized with memoization or loops.
```js
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
```

### 39. What is currying?
- Converting a function of multiple arguments into a chain of single-argument functions.
- Enables partial application and reuse.
```js
const add = (a) => (b) => a + b;
const add5 = add(5);
add5(3); // 8
```

### 40. What is memoization?
- Caching the result of a function for given inputs to avoid recomputation.
- Good for expensive pure functions (e.g. recursive Fibonacci).

### 41. What are debounce and throttle?
- Debounce: run after the user stops triggering for N ms (search input, window resize end).
- Throttle: run at most once every N ms (scroll, mouse move).
- Both limit how often an expensive handler fires.

### 42. What is function composition?
- Combining small functions so output of one feeds the next.
```js
const compose = (f, g) => (x) => f(g(x));
```

---

## 4. Closures and `this`

### 43. What is a closure?
- A function bundled with its lexical environment; it remembers variables from the scope where it was created, even after that scope has finished.
- Used for data privacy, factories, callbacks, memoization, and partial application.
```js
function counter() {
  let count = 0;
  return () => ++count;
}
const c = counter();
c(); // 1
c(); // 2
```

### 44. What are practical uses of closures?
- Private variables / encapsulation (module pattern).
- Function factories (e.g. `makeMultiplier(2)`).
- Maintaining state in callbacks and event handlers.
- Debounce, throttle, once, memoize.

### 45. What are the disadvantages of closures?
- Variables stay in memory as long as the closure lives, which can cause memory leaks if not released.
- Overuse can make code harder to follow.

### 46. What is `this` in JavaScript?
- `this` refers to the object that is executing the current function; its value depends on how the function is called.
- Method call (`obj.fn()`): `this` is `obj`.
- Plain function call: `window` (or `undefined` in strict mode).
- Arrow function: lexical `this` from outer scope.
- `new Foo()`: the new object.
- `call/apply/bind`: explicitly set.

### 47. How does `this` work in arrow functions?
- Arrow functions don't have their own `this`; they capture it from where they are defined.
- Useful in callbacks inside class methods or timers.
```js
class Timer {
  constructor() { this.sec = 0; setInterval(() => this.sec++, 1000); }
}
```

### 48. `call` vs `apply` vs `bind`?
- All let you set `this` explicitly.
- `call(ctx, a, b)`: invokes now, arguments listed.
- `apply(ctx, [a, b])`: invokes now, arguments as array.
- `bind(ctx, a)`: returns a new function with `this` fixed, invoked later.
```js
function hi(greet) { return greet + " " + this.name; }
hi.call({ name: "A" }, "Hello");
```

### 49. Why is `this` lost in callbacks and how to fix it?
- Passing a method as a callback detaches it from its object.
- Fix with `bind`, an arrow function wrapper, or arrow class fields.
```js
setTimeout(obj.method.bind(obj), 100);
setTimeout(() => obj.method(), 100);
```

---

## 5. Objects, Prototypes, Classes

### 50. How do you create objects in JavaScript?
- Object literal `{}`.
- Constructor function with `new`.
- `Object.create(proto)`.
- ES6 `class`.
- Factory functions.

### 51. What is a prototype?
- Every object has a hidden link (`[[Prototype]]`, accessible via `__proto__` or `Object.getPrototypeOf`) to another object.
- If a property isn't found on the object, JS looks up the prototype chain.
- Functions have a `prototype` property used for objects created with `new`.
```js
function Person(name) { this.name = name; }
Person.prototype.hello = function () { return "Hi " + this.name; };
new Person("A").hello();
```

### 52. What is the prototype chain?
- The linked series of prototypes JS searches to find a property or method.
- Ends at `Object.prototype`, whose prototype is `null`.
- That's how inheritance works in JS.

### 53. `__proto__` vs `prototype`?
- `prototype`: property on constructor functions, defines what instances inherit.
- `__proto__`: property on instances pointing to their constructor's `prototype`.
- `new Foo().__proto__ === Foo.prototype` is `true`.

### 54. What is prototypal inheritance?
- Objects inherit directly from other objects through the prototype chain, not from classes.
- ES6 classes are syntactic sugar over this.

### 55. What are ES6 classes?
- Cleaner syntax for constructor functions and prototypes.
- Include `constructor`, methods, `static`, getters/setters, `extends`, `super`, private fields (`#x`).
```js
class Animal {
  #secret = 1;
  constructor(name) { this.name = name; }
  speak() { return `${this.name} makes a sound`; }
}
class Dog extends Animal {
  speak() { return super.speak() + " - Woof"; }
}
```

### 56. What does the `new` keyword do?
- Creates an empty object.
- Links its prototype to the constructor's `prototype`.
- Runs the constructor with `this` pointing to the new object.
- Returns the object (unless the constructor returns another object).

### 57. What are getters and setters?
- Special methods to read/write a property with custom logic.
```js
const user = {
  _name: "a",
  get name() { return this._name.toUpperCase(); },
  set name(v) { this._name = v; },
};
```

### 58. `Object.freeze` vs `Object.seal` vs `const`?
- `const`: variable can't be reassigned, object can still change.
- `Object.seal`: can't add/remove properties, can change existing ones.
- `Object.freeze`: can't add, remove, or change (shallow).

### 59. Shallow copy vs deep copy?
- Shallow: copies top-level; nested objects are shared (`{...obj}`, `Object.assign`).
- Deep: copies everything (`structuredClone(obj)`, or `JSON.parse(JSON.stringify(obj))` with limits: loses functions, `undefined`, `Date` becomes string).

### 60. How do you check if a property exists in an object?
- `"key" in obj` (includes prototype chain).
- `obj.hasOwnProperty("key")` or `Object.hasOwn(obj, "key")` (own only).

### 61. What is `Object.create`?
- Creates a new object with a specified prototype.
```js
const proto = { hi() { return "hi"; } };
const o = Object.create(proto);
o.hi();
```

### 62. What is method chaining?
- Calling methods one after another because each returns `this` or a new value.
```js
arr.filter(Boolean).map((x) => x * 2).reduce((a, b) => a + b, 0);
```

---

## 6. Arrays and Objects Methods

### 63. `map` vs `forEach`?
- `map` returns a new array of transformed values; chainable.
- `forEach` returns `undefined`; used only for side effects.

### 64. `filter`, `find`, `findIndex`, `some`, `every`?
- `filter`: all matches as a new array.
- `find`: first matching element; `findIndex`: its index.
- `some`: true if at least one matches; `every`: true if all match.

### 65. How does `reduce` work?
- Reduces an array to a single value using an accumulator.
```js
[1, 2, 3].reduce((acc, n) => acc + n, 0); // 6
```
- Can also build objects (grouping, counting).

### 66. `slice` vs `splice`?
- `slice(start, end)`: returns a copy of a portion, doesn't change the original.
- `splice(start, deleteCount, ...items)`: modifies the original (remove/insert).

### 67. `push`, `pop`, `shift`, `unshift`?
- `push`/`pop`: add/remove at end.
- `unshift`/`shift`: add/remove at start (slower, reindexes).

### 68. `concat` vs spread for merging arrays?
- Both produce a new array: `a.concat(b)` or `[...a, ...b]`. Spread is more modern and flexible.

### 69. `includes` vs `indexOf`?
- `includes` returns boolean and handles `NaN`.
- `indexOf` returns index or -1 and can't find `NaN`.

### 70. How does `sort` work and its pitfall?
- Default sort converts to strings, so numbers sort wrongly (`[10,9,1]` becomes `[1,10,9]`).
- Use a comparator: `arr.sort((a, b) => a - b)`.
- It mutates the original array (`toSorted` returns a copy).

### 71. Mutable vs immutable array methods?
- Mutating: `push`, `pop`, `splice`, `sort`, `reverse`.
- Non-mutating: `map`, `filter`, `slice`, `concat`, spread, `toSorted`.
- React state updates should use non-mutating methods.

### 72. What are `Map` and `Set`? How do they differ from object/array?
- `Set`: collection of unique values.
- `Map`: key-value pairs where keys can be any type, keeps insertion order, has `size`.
- Objects only use string/symbol keys.
```js
const s = new Set([1, 1, 2]); // {1, 2}
```

### 73. `WeakMap` and `WeakSet`?
- Hold weak references to objects as keys; entries are garbage collected when the object is no longer used elsewhere.
- Not iterable; used for private data and caching without memory leaks.

### 74. What are iterators and generators?
- Iterator: object with `next()` returning `{ value, done }`; makes things iterable with `for...of`.
- Generator: function (`function*`) that can pause with `yield` and resume.
```js
function* gen() { yield 1; yield 2; }
[...gen()]; // [1, 2]
```

### 75. `for...in` vs `for...of`?
- `for...in` loops over enumerable keys of an object (includes inherited).
- `for...of` loops over values of iterables (arrays, strings, Maps, Sets).

### 76. What are modules (`import`/`export`)?
- Split code into files with their own scope.
- Named exports (`export const x`) and default export (`export default`).
- Static, loaded once, strict mode by default. Browser needs `type="module"`.
```js
import { add } from "./math.js";
```

### 77. CommonJS vs ES Modules?
- CommonJS: `require`/`module.exports`, synchronous, Node default historically.
- ESM: `import`/`export`, static (tree-shakable), async-friendly, standard.

---

## 7. Asynchronous JavaScript

### 78. Is JavaScript single-threaded? What does that mean?
- Yes, it has one call stack and executes one thing at a time.
- Long tasks block everything (UI freezes).
- Async operations (timers, network) are handled by the browser/Node outside the stack, so JS stays non-blocking.

### 79. What is the event loop?
- The mechanism that lets single-threaded JS handle async work.
- Steps: run code on the call stack, async work goes to Web APIs, finished callbacks queue up, the event loop pushes them onto the stack when it is empty.
- Microtask queue (promises) has priority over the macrotask queue (timers, events).

### 80. Call stack, Web APIs, callback queue, microtask queue?
- Call stack: where functions execute (LIFO).
- Web APIs: browser features (timers, fetch, DOM events) that run outside the stack.
- Macrotask (callback) queue: `setTimeout`, `setInterval`, UI events.
- Microtask queue: promise callbacks, `queueMicrotask`; drained fully before the next macrotask.
```js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);
// 1 4 3 2
```

### 81. What is a Promise?
- An object representing the eventual result (or failure) of an async operation.
- Three states: pending, fulfilled, rejected.
- Consume with `.then()`, `.catch()`, `.finally()`.
```js
const p = new Promise((resolve, reject) => setTimeout(() => resolve("done"), 1000));
p.then(console.log).catch(console.error);
```

### 82. What is promise chaining?
- Each `.then()` returns a new promise, so you can run steps in order and avoid callback hell.
- A thrown error skips to the next `.catch()`.

### 83. `Promise.all` vs `allSettled` vs `race` vs `any`?
- `all`: waits for all; rejects if any fails.
- `allSettled`: waits for all, gives status of each, never rejects.
- `race`: first to settle (resolve or reject).
- `any`: first to fulfill; rejects only if all fail.

### 84. What is async/await?
- Syntactic sugar over promises that makes async code look synchronous.
- `async` functions always return a promise; `await` pauses until the promise settles.
- Use `try/catch` for errors.
```js
async function load() {
  try {
    const res = await fetch("/api");
    return await res.json();
  } catch (e) { console.error(e); }
}
```

### 85. How do you run async tasks in parallel with async/await?
- Don't `await` each in sequence; start all and `await Promise.all`.
```js
const [a, b] = await Promise.all([fetchA(), fetchB()]);
```

### 86. What is callback hell and how do you avoid it?
- Deeply nested callbacks that are hard to read and maintain.
- Avoid with Promises, async/await, and splitting code into named functions.

### 87. `setTimeout` vs `setInterval` vs `requestAnimationFrame`?
- `setTimeout`: runs once after a delay (delay is a minimum, not a guarantee).
- `setInterval`: repeats until cleared with `clearInterval`.
- `requestAnimationFrame`: runs before the next repaint; best for smooth animations.

### 88. What is the Fetch API? Does it reject on 404?
- Modern promise-based way to make HTTP requests.
- It only rejects on network failure; for 404/500 you must check `res.ok`.
```js
const res = await fetch(url);
if (!res.ok) throw new Error(res.status);
```

### 89. Fetch vs Axios?
- Fetch is built in; needs manual JSON parsing and `res.ok` checks.
- Axios is a library: auto JSON, interceptors, timeouts, rejects on HTTP errors, request cancellation helpers.

### 90. What is AbortController?
- Lets you cancel fetch requests or other async operations.
- Useful for cancelling stale requests (e.g. search typing, React cleanup).

### 91. What is error handling in JS?
- `try/catch/finally` for sync and `await` code.
- `.catch()` for promises.
- Custom errors by extending `Error`; `throw` to raise.
- `unhandledrejection` event for uncaught promise errors.
```js
class AppError extends Error {}
```

---

## 8. DOM, Events, Browser

### 92. What is the DOM?
- Document Object Model: tree-like representation of the HTML page that JS can read and modify.
- Each tag becomes a node; you can add, remove, and change nodes and attributes.

### 93. How do you select DOM elements?
- `getElementById`, `getElementsByClassName`, `querySelector` (first match), `querySelectorAll` (all matches, static NodeList).
- `getElementsBy...` return live collections; `querySelectorAll` returns a static list.

### 94. `innerHTML` vs `textContent` vs `innerText`?
- `innerHTML`: parses HTML (XSS risk with user input).
- `textContent`: all text, fast and safe.
- `innerText`: only visible text, affected by CSS, triggers reflow.

### 95. What is event bubbling and capturing?
- Capturing: event travels from root down to the target.
- Bubbling: from target back up to the root (default for listeners).
- Third argument of `addEventListener(type, fn, true)` enables capturing.

### 96. What is event delegation?
- Attach one listener to a parent and use `event.target` to handle children.
- Benefits: fewer listeners, works for dynamically added elements, better performance.
```js
list.addEventListener("click", (e) => {
  if (e.target.matches("li")) console.log(e.target.textContent);
});
```

### 97. `stopPropagation` vs `preventDefault`?
- `stopPropagation()`: stops the event from bubbling/capturing further.
- `preventDefault()`: cancels the browser's default action (form submit, link click).

### 98. `target` vs `currentTarget`?
- `event.target`: the element that actually triggered the event.
- `event.currentTarget`: the element the listener is attached to.

### 99. `localStorage` vs `sessionStorage` vs cookies?
- localStorage: ~5MB, persists until cleared, same-origin.
- sessionStorage: cleared when the tab closes.
- Cookies: ~4KB, sent with every request, can have expiry and `HttpOnly`/`Secure` flags.
- Storage only holds strings: use `JSON.stringify/parse`.

### 100. What is JSON? `JSON.stringify` and `JSON.parse`?
- Lightweight text format for data exchange.
- `stringify` converts objects to a string; `parse` converts back.
- Functions, `undefined`, and symbols are dropped by `stringify`.

### 101. What is CORS?
- Cross-Origin Resource Sharing: browser security rule blocking requests to a different origin unless the server allows it via headers (`Access-Control-Allow-Origin`).
- Fix on the server (e.g. `cors` middleware in Express), not in frontend code.

### 102. What are Web Workers?
- Run JS in a background thread so heavy work doesn't freeze the UI.
- Communicate with the main thread via `postMessage`; no direct DOM access.

### 103. What are cookies? Key attributes?
- Small data stored in the browser and sent to the server.
- `HttpOnly` (not readable by JS), `Secure` (HTTPS only), `SameSite` (CSRF protection), `Expires/Max-Age`.

### 104. What are XSS and CSRF? How do you prevent them?
- XSS: attacker injects script into your page. Prevent by escaping output, avoiding `innerHTML` with user data, using CSP.
- CSRF: tricking a logged-in user into sending requests. Prevent with CSRF tokens and `SameSite` cookies.

---

## 9. Advanced and Misc

### 105. What is garbage collection and memory leaks?
- JS automatically frees memory for objects no longer reachable (mark-and-sweep).
- Leaks happen from forgotten timers, detached DOM nodes, unremoved event listeners, accidental globals, large closures.
- Fix: clear intervals, remove listeners, avoid globals.

### 106. What is a polyfill?
- Code that adds a modern feature to older browsers that lack it.
- Example: writing your own `Array.prototype.includes` if missing.

### 107. What is transpiling (Babel) and bundling (Webpack/Vite)?
- Transpiler converts modern JS to older JS for compatibility.
- Bundler combines many modules into optimized files and handles assets, minification, tree shaking.

### 108. What is tree shaking?
- Removing unused exports from the final bundle, which works with ES modules' static structure.

### 109. What is the difference between synchronous and asynchronous code?
- Sync: runs line by line, each waits for the previous.
- Async: long operations don't block; results handled later through callbacks, promises, or `await`.

### 110. What are the `==` coercion rules to remember?
- `null == undefined` is true, but neither equals anything else.
- Objects convert to primitives via `valueOf`/`toString`.
- `NaN` is never equal to anything.
- Just use `===`.

### 111. What is `use strict` impact on `this`?
- In strict mode, `this` inside a plain function is `undefined` instead of the global object.

### 112. What is a module pattern / singleton / observer?
- Module pattern: closure/IIFE to expose public API, hide private data.
- Singleton: only one instance (ES modules naturally act like this).
- Observer/pub-sub: subscribers register callbacks that are notified on events.

### 113. What are Proxy and Reflect?
- `Proxy` wraps an object to intercept operations (get, set, delete); used for validation, reactivity (Vue 3).
- `Reflect` provides methods mirroring those operations.
```js
const p = new Proxy({}, { get: (t, k) => (k in t ? t[k] : "N/A") });
```

### 114. What is `Object.entries`, `keys`, `values`, `fromEntries`?
- `keys`/`values`/`entries`: arrays of an object's own enumerable keys, values, or `[key, value]` pairs.
- `fromEntries`: builds an object from pairs; handy for transforming objects.

### 115. What are labeled statements, `break`, and `continue`?
- `break` exits a loop; `continue` skips to the next iteration.
- Labels let you break out of nested loops: `outer: for(...){ for(...){ break outer; } }`.

### 116. What is event-driven programming?
- Program flow is controlled by events (clicks, network responses, timers) handled by listeners.
- Core model of browser JS and Node.js.

### 117. What are the best practices in JavaScript?
- Use `const`/`let`, `===`, and strict mode.
- Small, pure, reusable functions; meaningful names.
- Handle errors in async code.
- Avoid global variables and mutations; prefer immutability.
- Use modules, linting (ESLint), and formatting (Prettier).

### 118. How do you optimize JavaScript performance?
- Debounce/throttle heavy handlers, lazy-load code and images.
- Minimize DOM access and reflows; batch updates.
- Use event delegation, memoization, Web Workers for heavy work.
- Code splitting, minification, caching.

### 119. What is the difference between `Object` and `Map`?
- Object keys: strings/symbols only; Map keys: any type.
- Map preserves insertion order, has `size`, and performs better for frequent add/remove.

### 120. What is a Symbol.iterator and how to make an object iterable?
- Define a `[Symbol.iterator]()` method returning an iterator.
```js
const range = {
  from: 1, to: 3,
  [Symbol.iterator]() {
    let c = this.from, t = this.to;
    return { next: () => (c <= t ? { value: c++, done: false } : { done: true }) };
  },
};
[...range]; // [1, 2, 3]
```

---

## 10. Quick "Difference Between" Round

### 121. `var` vs `let` vs `const`
- Scope: function vs block vs block. Reassign: yes/yes/no. Hoisting: initialized `undefined` / TDZ / TDZ.

### 122. `==` vs `===`
- Loose (coerces) vs strict (no coercion).

### 123. `null` vs `undefined`
- Intentional empty value vs not assigned.

### 124. `map` vs `forEach`
- Returns new array vs returns nothing.

### 125. `slice` vs `splice`
- Copy without mutation vs modifies original.

### 126. `call` vs `apply` vs `bind`
- Invoke with args list vs invoke with args array vs return bound function.

### 127. Arrow vs normal function
- No own `this`/`arguments`/`new` vs full function behavior.

### 128. `for...in` vs `for...of`
- Keys of objects vs values of iterables.

### 129. Shallow vs deep copy
- Nested references shared vs fully independent.

### 130. Callback vs Promise vs async/await
- Nested functions vs chainable objects vs sync-looking syntax over promises.

### 131. `localStorage` vs `sessionStorage` vs cookies
- Persistent vs per-tab vs small and sent to server.

### 132. Microtask vs macrotask
- Promise callbacks (run first) vs timers/events (run after microtasks drain).

### 133. `Promise.all` vs `Promise.allSettled`
- Fails fast vs always waits and reports each result.

### 134. `target` vs `currentTarget`
- Element that triggered the event vs element holding the listener.

### 135. `Object.freeze` vs `const`
- Prevents changes to object contents vs prevents reassigning the variable.
