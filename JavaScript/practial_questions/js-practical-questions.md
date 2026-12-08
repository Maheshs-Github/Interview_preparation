# JavaScript Practical Interview Questions with Answers

---

## 1. Strings and Numbers

### 1. Reverse a string
Split into characters, reverse the array, join back.
```js
const reverse = (s) => s.split("").reverse().join("");
reverse("hello"); // "olleh"
```

### 2. Check if a string is a palindrome
Compare the string with its reverse (normalize case and remove non-alphanumerics if needed).
```js
const isPalindrome = (s) => {
  const c = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return c === c.split("").reverse().join("");
};
isPalindrome("A man, a plan, a canal: Panama"); // true
```

### 3. Count vowels in a string
```js
const countVowels = (s) => (s.match(/[aeiou]/gi) || []).length;
countVowels("Hello World"); // 3
```

### 4. Count character frequency
Use an object as a counter.
```js
const freq = (s) => {
  const map = {};
  for (const ch of s) map[ch] = (map[ch] || 0) + 1;
  return map;
};
freq("banana"); // { b:1, a:3, n:2 }
```

### 5. Find the first non-repeating character
Count frequency first, then find the first char with count 1.
```js
const firstUnique = (s) => {
  const m = {};
  for (const c of s) m[c] = (m[c] || 0) + 1;
  return [...s].find((c) => m[c] === 1) ?? null;
};
firstUnique("aabbcdd"); // "c"
```

### 6. Find the most repeated character
```js
const maxChar = (s) => {
  const m = {};
  for (const c of s) m[c] = (m[c] || 0) + 1;
  return Object.keys(m).reduce((a, b) => (m[a] >= m[b] ? a : b));
};
maxChar("javascript"); // "a"
```

### 7. Check if two strings are anagrams
Sort both and compare.
```js
const isAnagram = (a, b) =>
  a.toLowerCase().split("").sort().join("") === b.toLowerCase().split("").sort().join("");
isAnagram("listen", "silent"); // true
```

### 8. Capitalize the first letter of each word
```js
const capitalize = (s) => s.split(" ").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
capitalize("hello big world"); // "Hello Big World"
```

### 9. Remove duplicate characters from a string
A `Set` keeps unique values in insertion order.
```js
const unique = (s) => [...new Set(s)].join("");
unique("aabbcc"); // "abc"
```

### 10. Find the longest word in a sentence
```js
const longest = (s) => s.split(" ").reduce((a, b) => (b.length > a.length ? b : a), "");
longest("I love JavaScript"); // "JavaScript"
```

### 11. Truncate a string with ellipsis
```js
const truncate = (s, n) => (s.length > n ? s.slice(0, n) + "..." : s);
truncate("Hello World", 5); // "Hello..."
```

### 12. Convert a string to camelCase / kebab-case
```js
const camel = (s) => s.toLowerCase().replace(/[-_ ](.)/g, (_, c) => c.toUpperCase());
camel("hello-world_test"); // "helloWorldTest"

const kebab = (s) => s.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
kebab("helloWorldTest"); // "hello-world-test"
```

### 13. Check if a number is prime
Test divisors only up to the square root.
```js
const isPrime = (n) => {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
};
isPrime(17); // true
```

### 14. Fibonacci series
```js
const fib = (n) => {
  const arr = [0, 1];
  for (let i = 2; i < n; i++) arr.push(arr[i - 1] + arr[i - 2]);
  return arr.slice(0, n);
};
fib(7); // [0,1,1,2,3,5,8]
```

### 15. Factorial of a number
```js
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
fact(5); // 120
```

### 16. Sum of digits of a number
```js
const sumDigits = (n) => [...String(Math.abs(n))].reduce((a, d) => a + +d, 0);
sumDigits(1234); // 10
```

### 17. Reverse a number
```js
const revNum = (n) => Math.sign(n) * +String(Math.abs(n)).split("").reverse().join("");
revNum(1234); // 4321
```

### 18. Check Armstrong number
Sum of digits each raised to the number of digits equals the number.
```js
const isArmstrong = (n) => {
  const d = String(n).split("");
  return d.reduce((a, x) => a + x ** d.length, 0) === n;
};
isArmstrong(153); // true
```

### 19. FizzBuzz
```js
for (let i = 1; i <= 15; i++) {
  console.log(i % 15 === 0 ? "FizzBuzz" : i % 3 === 0 ? "Fizz" : i % 5 === 0 ? "Buzz" : i);
}
```

### 20. Swap two variables without a temp variable
```js
let a = 1, b = 2;
[a, b] = [b, a];
// a=2, b=1
```

---

## 2. Arrays

### 21. Find the largest and smallest number in an array
```js
const arr = [4, 9, 1, 7];
Math.max(...arr); // 9
Math.min(...arr); // 1
```

### 22. Find the second largest number
Remove duplicates, sort descending, pick index 1.
```js
const second = (a) => [...new Set(a)].sort((x, y) => y - x)[1];
second([10, 5, 20, 20, 8]); // 10
```

### 23. Remove duplicates from an array
```js
const uniq = (a) => [...new Set(a)];
uniq([1, 2, 2, 3, 3]); // [1,2,3]
```

### 24. Sum of all array elements
```js
const sum = (a) => a.reduce((acc, n) => acc + n, 0);
sum([1, 2, 3, 4]); // 10
```

### 25. Flatten a nested array
Built-in: `flat(Infinity)`. Manual: recursion.
```js
[1, [2, [3, [4]]]].flat(Infinity); // [1,2,3,4]

const flatten = (a) => a.reduce((acc, x) => acc.concat(Array.isArray(x) ? flatten(x) : x), []);
```

### 26. Reverse an array without `reverse()`
```js
const rev = (a) => { const r = []; for (let i = a.length - 1; i >= 0; i--) r.push(a[i]); return r; };
rev([1, 2, 3]); // [3,2,1]
```

### 27. Find common elements of two arrays (intersection)
```js
const common = (a, b) => a.filter((x) => b.includes(x));
common([1, 2, 3], [2, 3, 4]); // [2,3]
```

### 28. Find the difference between two arrays
```js
const diff = (a, b) => a.filter((x) => !b.includes(x));
diff([1, 2, 3], [2, 3, 4]); // [1]
```

### 29. Merge two arrays and remove duplicates (union)
```js
const union = (a, b) => [...new Set([...a, ...b])];
union([1, 2], [2, 3]); // [1,2,3]
```

### 30. Chunk an array into groups of size n
```js
const chunk = (a, n) => {
  const out = [];
  for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n));
  return out;
};
chunk([1, 2, 3, 4, 5], 2); // [[1,2],[3,4],[5]]
```

### 31. Rotate an array by k positions
```js
const rotate = (a, k) => { k %= a.length; return [...a.slice(-k), ...a.slice(0, -k)]; };
rotate([1, 2, 3, 4, 5], 2); // [4,5,1,2,3]
```

### 32. Move all zeros to the end
```js
const moveZeros = (a) => [...a.filter((x) => x !== 0), ...a.filter((x) => x === 0)];
moveZeros([0, 1, 0, 3, 12]); // [1,3,12,0,0]
```

### 33. Two Sum (indices adding up to target)
Use a map of value to index for O(n).
```js
const twoSum = (nums, target) => {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
};
twoSum([2, 7, 11, 15], 9); // [0,1]
```

### 34. Find duplicates in an array
```js
const dups = (a) => a.filter((x, i) => a.indexOf(x) !== i);
dups([1, 2, 3, 2, 4, 1]); // [2,1]
```

### 35. Find the missing number from 1 to n
Expected sum minus actual sum.
```js
const missing = (a, n) => (n * (n + 1)) / 2 - a.reduce((s, x) => s + x, 0);
missing([1, 2, 4, 5], 5); // 3
```

### 36. Check if an array is sorted
```js
const isSorted = (a) => a.every((x, i) => i === 0 || a[i - 1] <= x);
isSorted([1, 2, 3]); // true
```

### 37. Sort an array of numbers (and why `sort()` alone fails)
Default `sort()` compares as strings. Pass a comparator.
```js
[10, 9, 1].sort();            // [1,10,9] (wrong)
[10, 9, 1].sort((a, b) => a - b); // [1,9,10]
```

### 38. Sort an array of objects by a property
```js
const users = [{ n: "B", age: 30 }, { n: "A", age: 25 }];
users.sort((a, b) => a.age - b.age);
// by string: users.sort((a, b) => a.n.localeCompare(b.n));
```

### 39. Group array items by a key
```js
const groupBy = (arr, key) =>
  arr.reduce((acc, o) => ((acc[o[key]] ||= []).push(o), acc), {});
groupBy([{ t: "a", v: 1 }, { t: "b", v: 2 }, { t: "a", v: 3 }], "t");
// { a:[...], b:[...] }
```

### 40. Count occurrences of each item in an array
```js
const count = (a) => a.reduce((m, x) => ((m[x] = (m[x] || 0) + 1), m), {});
count(["a", "b", "a"]); // { a:2, b:1 }
```

### 41. Find the maximum sum of a subarray (Kadane)
```js
const maxSub = (a) => {
  let cur = a[0], best = a[0];
  for (let i = 1; i < a.length; i++) {
    cur = Math.max(a[i], cur + a[i]);
    best = Math.max(best, cur);
  }
  return best;
};
maxSub([-2, 1, -3, 4, -1, 2, 1, -5, 4]); // 6
```

### 42. Binary search
Works on a sorted array; halves the search space each step: O(log n).
```js
const bsearch = (a, t) => {
  let l = 0, r = a.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (a[m] === t) return m;
    a[m] < t ? (l = m + 1) : (r = m - 1);
  }
  return -1;
};
bsearch([1, 3, 5, 7, 9], 7); // 3
```

### 43. Bubble sort
```js
const bubble = (a) => {
  for (let i = 0; i < a.length; i++)
    for (let j = 0; j < a.length - i - 1; j++)
      if (a[j] > a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]];
  return a;
};
```

### 44. Remove falsy values from an array
```js
[0, 1, "", "a", null, undefined, NaN].filter(Boolean); // [1,"a"]
```

### 45. Get unique values from an array of objects by key
```js
const uniqBy = (arr, key) => [...new Map(arr.map((o) => [o[key], o])).values()];
uniqBy([{ id: 1 }, { id: 1 }, { id: 2 }], "id"); // [{id:1},{id:2}]
```

---

## 3. Objects

### 46. Deep clone an object
`structuredClone` is the modern way. `JSON.parse(JSON.stringify())` works for plain data but drops functions, `undefined`, and `Date` types.
```js
const copy = structuredClone(obj);
const copy2 = JSON.parse(JSON.stringify(obj));
```

### 47. Shallow copy vs deep copy
Shallow copy duplicates only the top level; nested objects are still shared. Deep copy duplicates everything.
```js
const a = { x: { y: 1 } };
const s = { ...a };
s.x.y = 99;
console.log(a.x.y); // 99 (shared!)
```

### 48. Merge two objects
Later keys override earlier ones.
```js
const merged = { ...obj1, ...obj2 };
Object.assign({}, obj1, obj2);
```

### 49. Check if an object is empty
```js
const isEmpty = (o) => Object.keys(o).length === 0;
isEmpty({}); // true
```

### 50. Loop through an object
```js
const o = { a: 1, b: 2 };
for (const [k, v] of Object.entries(o)) console.log(k, v);
Object.keys(o); Object.values(o);
```

### 51. Invert keys and values of an object
```js
const invert = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
invert({ a: 1, b: 2 }); // { 1:"a", 2:"b" }
```

### 52. Flatten a nested object
```js
const flat = (o, pre = "") =>
  Object.entries(o).reduce((acc, [k, v]) => {
    const key = pre ? `${pre}.${k}` : k;
    return typeof v === "object" && v !== null ? { ...acc, ...flat(v, key) } : { ...acc, [key]: v };
  }, {});
flat({ a: { b: 1, c: { d: 2 } } }); // { "a.b":1, "a.c.d":2 }
```

### 53. Deep clone manually (recursive)
```js
const clone = (o) => {
  if (o === null || typeof o !== "object") return o;
  const out = Array.isArray(o) ? [] : {};
  for (const k in o) out[k] = clone(o[k]);
  return out;
};
```

### 54. Deep compare two objects
```js
const equal = (a, b) => {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object" || !a || !b) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  return ka.length === kb.length && ka.every((k) => equal(a[k], b[k]));
};
```

### 55. Pick or omit keys from an object
```js
const pick = (o, keys) => Object.fromEntries(keys.map((k) => [k, o[k]]));
const omit = (o, keys) => Object.fromEntries(Object.entries(o).filter(([k]) => !keys.includes(k)));
```

### 56. Safely access nested properties
Optional chaining and nullish coalescing avoid errors.
```js
const city = user?.address?.city ?? "Unknown";
```

### 57. Freeze vs seal an object
`Object.freeze` blocks adding, deleting, and changing properties. `Object.seal` blocks adding/deleting but allows changing values. Both are shallow.
```js
const o = Object.freeze({ a: 1 });
o.a = 2; // ignored
```

### 58. Convert array of pairs to object and back
```js
Object.fromEntries([["a", 1], ["b", 2]]); // {a:1,b:2}
Object.entries({ a: 1 });                 // [["a",1]]
```

### 59. Count the number of keys in an object
```js
Object.keys({ a: 1, b: 2 }).length; // 2
```

### 60. Check if a key exists in an object
```js
"a" in obj;
obj.hasOwnProperty("a");
Object.hasOwn(obj, "a");
```

---

## 4. Functions, Closures, `this`

### 61. What is a closure? Give an example
A function that remembers variables from its outer scope even after the outer function has finished.
```js
function counter() {
  let c = 0;
  return () => ++c;
}
const next = counter();
next(); // 1
next(); // 2
```

### 62. Create a private variable using closure
```js
const bank = (() => {
  let balance = 0;
  return { deposit: (n) => (balance += n), get: () => balance };
})();
bank.deposit(100);
bank.get(); // 100 (balance is not directly accessible)
```

### 63. Write a function that runs only once
```js
const once = (fn) => {
  let done = false, res;
  return (...args) => (done ? res : ((done = true), (res = fn(...args))));
};
const init = once(() => console.log("init"));
init(); init(); // logs once
```

### 64. Implement currying
Turn `f(a, b, c)` into `f(a)(b)(c)`.
```js
const curry = (fn) => function c(...args) {
  return args.length >= fn.length ? fn(...args) : (...more) => c(...args, ...more);
};
const add = curry((a, b, c) => a + b + c);
add(1)(2)(3); // 6
```

### 65. Implement `sum(1)(2)(3)()`
```js
const sum = (a) => (b) => (b === undefined ? a : sum(a + b));
sum(1)(2)(3)(); // 6
```

### 66. Implement debounce
Waits until the user stops calling for `delay` ms. Used for search boxes, resize.
```js
const debounce = (fn, delay) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
};
input.addEventListener("input", debounce(search, 300));
```

### 67. Implement throttle
Runs at most once per interval. Used for scroll events.
```js
const throttle = (fn, limit) => {
  let wait = false;
  return (...args) => {
    if (wait) return;
    fn(...args);
    wait = true;
    setTimeout(() => (wait = false), limit);
  };
};
```

### 68. Implement memoization
Cache results of expensive calls.
```js
const memo = (fn) => {
  const cache = {};
  return (n) => (n in cache ? cache[n] : (cache[n] = fn(n)));
};
const fibm = memo((n) => (n < 2 ? n : fibm(n - 1) + fibm(n - 2)));
```

### 69. Implement function composition and pipe
```js
const compose = (...fns) => (x) => fns.reduceRight((v, f) => f(v), x);
const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);
pipe((x) => x + 1, (x) => x * 2)(3); // 8
```

### 70. `call`, `apply`, `bind`
All set `this`. `call(thisArg, a, b)` runs immediately. `apply(thisArg, [a, b])` runs immediately with an array. `bind(thisArg)` returns a new function.
```js
function hi(g) { return g + " " + this.name; }
hi.call({ name: "Ravi" }, "Hello");
hi.apply({ name: "Ravi" }, ["Hello"]);
const f = hi.bind({ name: "Ravi" }); f("Hello");
```

### 71. Implement your own `bind`
```js
Function.prototype.myBind = function (ctx, ...a) {
  const fn = this;
  return (...b) => fn.apply(ctx, [...a, ...b]);
};
```

### 72. How does `this` behave in different contexts?
- Global/function (non-strict): `window`
- Method: the object before the dot
- Arrow function: inherits `this` from the surrounding scope
- Constructor with `new`: the new object
```js
const o = { n: "A", reg() { return this.n; }, arr: () => this.n };
o.reg(); // "A"
o.arr(); // undefined (arrow uses outer this)
```

### 73. Arrow function vs normal function
Arrow functions have no own `this`, `arguments`, or `prototype`, and can't be used with `new`. They are shorter and good for callbacks.

### 74. Rest vs spread operator
Rest collects values into an array (in parameters). Spread expands an array/object into individual items.
```js
const sum = (...nums) => nums.reduce((a, b) => a + b, 0); // rest
Math.max(...[1, 2, 3]);                                     // spread
```

### 75. What is an IIFE and why use it?
A function that runs immediately, creating a private scope.
```js
(function () { const secret = 1; console.log("runs now"); })();
```

### 76. Recursion: sum of array, power, flatten
```js
const sumArr = (a) => (a.length === 0 ? 0 : a[0] + sumArr(a.slice(1)));
const pow = (b, e) => (e === 0 ? 1 : b * pow(b, e - 1));
```

### 77. Higher-order functions: `map`, `filter`, `reduce`
```js
const nums = [1, 2, 3, 4];
nums.map((n) => n * 2);          // [2,4,6,8]
nums.filter((n) => n % 2 === 0); // [2,4]
nums.reduce((a, n) => a + n, 0); // 10
```

### 78. Implement `map` yourself (polyfill)
```js
Array.prototype.myMap = function (cb) {
  const out = [];
  for (let i = 0; i < this.length; i++) out.push(cb(this[i], i, this));
  return out;
};
```

### 79. Implement `filter` and `reduce` polyfills
```js
Array.prototype.myFilter = function (cb) {
  const out = [];
  for (let i = 0; i < this.length; i++) if (cb(this[i], i, this)) out.push(this[i]);
  return out;
};
Array.prototype.myReduce = function (cb, init) {
  let acc = init, i = 0;
  if (acc === undefined) { acc = this[0]; i = 1; }
  for (; i < this.length; i++) acc = cb(acc, this[i], i, this);
  return acc;
};
```

### 80. Implement a custom `Promise.all`
```js
const promiseAll = (promises) =>
  new Promise((resolve, reject) => {
    const results = []; let done = 0;
    promises.forEach((p, i) =>
      Promise.resolve(p).then((v) => {
        results[i] = v;
        if (++done === promises.length) resolve(results);
      }, reject));
    if (!promises.length) resolve([]);
  });
```

---

## 5. Output-Based (Tricky) Questions

### 81. `var` in a loop with `setTimeout`
```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);
// 3 3 3
```
`var` is function-scoped, so all callbacks share one `i`, which is 3 by the time they run. Fix with `let` (new binding per iteration) or an IIFE.
```js
for (let i = 0; i < 3; i++) setTimeout(() => console.log(i), 0); // 0 1 2
```

### 82. Hoisting
```js
console.log(a); // undefined
var a = 5;
console.log(b); // ReferenceError (temporal dead zone)
let b = 5;
```
`var` is hoisted and initialized as `undefined`. `let`/`const` are hoisted but not usable before declaration.

### 83. Function hoisting
```js
hello(); // works
function hello() { console.log("hi"); }
sayHi(); // TypeError: sayHi is not a function
var sayHi = function () {};
```

### 84. Type coercion
```js
console.log(1 + "2");   // "12"
console.log("3" - 1);   // 2
console.log(true + 1);  // 2
console.log([] + []);   // ""
console.log([] == false); // true
console.log(null == undefined);  // true
console.log(null === undefined); // false
```

### 85. `typeof` quirks
```js
typeof null;      // "object" (historical bug)
typeof [];        // "object" (use Array.isArray)
typeof NaN;       // "number"
typeof undefined; // "undefined"
```

### 86. `NaN` comparisons
```js
NaN === NaN;          // false
Number.isNaN(NaN);    // true
```

### 87. `0.1 + 0.2`
```js
0.1 + 0.2 === 0.3; // false (0.30000000000000004)
Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON; // true
```
Floating-point precision issue.

### 88. Event loop order
```js
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
// 1 4 3 2
```
Sync code first, then microtasks (promises), then macrotasks (setTimeout).

### 89. `this` lost in a callback
```js
const user = { name: "A", greet() { console.log(this.name); } };
setTimeout(user.greet, 0);             // undefined (this lost)
setTimeout(() => user.greet(), 0);     // "A"
setTimeout(user.greet.bind(user), 0);  // "A"
```

### 90. `const` with objects
```js
const o = { a: 1 };
o.a = 2;       // allowed (mutating)
o = {};        // TypeError (reassigning)
```

### 91. Array equality
```js
[1, 2] === [1, 2]; // false (different references)
JSON.stringify([1, 2]) === JSON.stringify([1, 2]); // true
```

### 92. `parseInt` with map
```js
["1", "2", "3"].map(parseInt); // [1, NaN, NaN]
```
`map` passes `(value, index)`, and `parseInt` treats index as radix. Fix: `.map(Number)`.

### 93. Object keys coercion
```js
const a = {}, b = { k: 1 }, c = { k: 2 };
a[b] = 123; a[c] = 456;
console.log(a[b]); // 456
```
Objects become the string `"[object Object]"`, so both write to the same key.

### 94. Short-circuit and nullish
```js
0 || "default";   // "default"
0 ?? "default";   // 0
"" && "x";        // ""
```
`||` falls back on any falsy value; `??` only on `null`/`undefined`.

### 95. Closures in a loop (fix with IIFE)
```js
for (var i = 0; i < 3; i++) {
  (function (j) { setTimeout(() => console.log(j), 0); })(i);
}
// 0 1 2
```

---

## 6. Async JavaScript

### 96. Callback vs Promise vs async/await
Callbacks nest and get messy ("callback hell"). Promises chain with `.then`. `async/await` makes async code read like sync code.
```js
// Promise
fetch("/api").then((r) => r.json()).then(console.log).catch(console.error);

// async/await
async function load() {
  try {
    const r = await fetch("/api");
    console.log(await r.json());
  } catch (e) { console.error(e); }
}
```

### 97. Create a Promise
```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
wait(1000).then(() => console.log("1s passed"));
```

### 98. `Promise.all` vs `allSettled` vs `race` vs `any`
- `all`: resolves when all succeed; rejects on first failure.
- `allSettled`: waits for all, returns each status.
- `race`: first to settle (success or failure) wins.
- `any`: first to succeed wins.
```js
await Promise.all([p1, p2]);
await Promise.allSettled([p1, p2]);
```

### 99. Run promises sequentially vs in parallel
```js
// Sequential
for (const url of urls) await fetch(url);

// Parallel
await Promise.all(urls.map((u) => fetch(u)));
```

### 100. Implement a sleep/delay function
```js
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await sleep(500);
```

### 101. Retry a failed API call
```js
const retry = async (fn, times = 3) => {
  for (let i = 0; i < times; i++) {
    try { return await fn(); }
    catch (e) { if (i === times - 1) throw e; }
  }
};
```

### 102. Add a timeout to a promise
```js
const withTimeout = (p, ms) =>
  Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("Timeout")), ms))]);
```

### 103. What is the event loop?
JS is single-threaded. The call stack runs sync code. Async tasks go to Web APIs; when done, callbacks queue up. Microtasks (promises) run before macrotasks (timers). The event loop moves queued callbacks onto the stack when it's empty.

### 104. Error handling in async code
```js
async function getData() {
  try {
    const res = await fetch("/api");
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.json();
  } catch (err) {
    console.error(err.message);
  } finally {
    console.log("done");
  }
}
```

### 105. Fetch data and display it
```js
async function showUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();
  document.getElementById("list").innerHTML = users.map((u) => `<li>${u.name}</li>`).join("");
}
```

### 106. POST data with fetch
```js
await fetch("/api/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Ravi" }),
});
```

### 107. Cancel a fetch request
```js
const ctrl = new AbortController();
fetch("/api", { signal: ctrl.signal });
ctrl.abort();
```

### 108. Limit concurrent promises (pool)
```js
const pool = async (tasks, limit) => {
  const results = [], running = new Set();
  for (const t of tasks) {
    const p = t().then((r) => (running.delete(p), r));
    running.add(p); results.push(p);
    if (running.size >= limit) await Promise.race(running);
  }
  return Promise.all(results);
};
```

### 109. Convert a callback API to a Promise (promisify)
```js
const promisify = (fn) => (...args) =>
  new Promise((res, rej) => fn(...args, (err, data) => (err ? rej(err) : res(data))));
```

### 110. What does `await` do inside `forEach`?
`forEach` doesn't wait for async callbacks. Use `for...of` or `Promise.all(map(...))`.
```js
for (const item of items) await process(item);
```

---

## 7. DOM and Events

### 111. Select and change DOM elements
```js
const el = document.querySelector(".box");
el.textContent = "Hello";
el.style.color = "red";
el.classList.add("active");
```

### 112. Create and append an element
```js
const li = document.createElement("li");
li.textContent = "New item";
document.querySelector("ul").appendChild(li);
```

### 113. Add and remove event listeners
```js
const handler = () => console.log("clicked");
btn.addEventListener("click", handler);
btn.removeEventListener("click", handler);
```

### 114. Event delegation
Attach one listener to a parent instead of many to children. Works for dynamically added items.
```js
document.querySelector("ul").addEventListener("click", (e) => {
  if (e.target.tagName === "LI") console.log(e.target.textContent);
});
```

### 115. Event bubbling vs capturing; `stopPropagation` vs `preventDefault`
Bubbling: event travels child to parent. Capturing: parent to child. `stopPropagation()` stops it moving further. `preventDefault()` stops the default action (like form submit or link navigation).
```js
form.addEventListener("submit", (e) => e.preventDefault());
```

### 116. Build a counter with buttons
```js
let count = 0;
const out = document.getElementById("count");
document.getElementById("inc").onclick = () => (out.textContent = ++count);
document.getElementById("dec").onclick = () => (out.textContent = --count);
```

### 117. Toggle dark mode and remember it
```js
const toggle = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("dark", document.body.classList.contains("dark"));
};
if (localStorage.getItem("dark") === "true") document.body.classList.add("dark");
```

### 118. Validate a form with JS
```js
form.addEventListener("submit", (e) => {
  const email = form.email.value.trim();
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    e.preventDefault();
    error.textContent = "Invalid email";
  }
});
```

### 119. Implement infinite scroll
```js
window.addEventListener("scroll", () => {
  if (window.innerHeight + scrollY >= document.body.offsetHeight - 100) loadMore();
});
```
Better: use `IntersectionObserver` on a sentinel element.

### 120. Lazy load images with IntersectionObserver
```js
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.src = e.target.dataset.src; io.unobserve(e.target); }
  });
});
document.querySelectorAll("img[data-src]").forEach((img) => io.observe(img));
```

### 121. Create a simple todo list
```js
add.onclick = () => {
  const li = document.createElement("li");
  li.textContent = input.value;
  li.onclick = () => li.remove();
  list.appendChild(li);
  input.value = "";
};
```

### 122. `localStorage` usage (save and read objects)
```js
localStorage.setItem("user", JSON.stringify({ name: "Ravi" }));
const user = JSON.parse(localStorage.getItem("user"));
```

### 123. Copy text to clipboard
```js
await navigator.clipboard.writeText("Hello");
```

### 124. Debounced search input
```js
search.addEventListener("input", debounce((e) => fetchResults(e.target.value), 300));
```

---

## 8. Utility Functions and Polyfills

### 125. Implement `Array.prototype.forEach`
```js
Array.prototype.myForEach = function (cb) {
  for (let i = 0; i < this.length; i++) cb(this[i], i, this);
};
```

### 126. Implement `Array.prototype.flat`
```js
const flat = (arr, d = 1) =>
  d > 0 ? arr.reduce((a, x) => a.concat(Array.isArray(x) ? flat(x, d - 1) : x), []) : arr.slice();
```

### 127. Implement `call` yourself
```js
Function.prototype.myCall = function (ctx, ...args) {
  ctx = ctx || globalThis;
  const key = Symbol();
  ctx[key] = this;
  const res = ctx[key](...args);
  delete ctx[key];
  return res;
};
```

### 128. Implement `Object.create`-style inheritance (prototype)
```js
function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { return this.name + " makes a sound"; };
function Dog(name) { Animal.call(this, name); }
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
new Dog("Tommy").speak();
```

### 129. ES6 class with inheritance
```js
class Animal {
  constructor(name) { this.name = name; }
  speak() { return `${this.name} makes a sound`; }
}
class Dog extends Animal {
  speak() { return `${super.speak()} - Woof`; }
}
new Dog("Tommy").speak();
```

### 130. Implement a simple event emitter
```js
class Emitter {
  constructor() { this.events = {}; }
  on(e, fn) { (this.events[e] ||= []).push(fn); }
  off(e, fn) { this.events[e] = (this.events[e] || []).filter((f) => f !== fn); }
  emit(e, ...a) { (this.events[e] || []).forEach((f) => f(...a)); }
}
```

### 131. Implement a simple pub/sub or observer
Same idea as the emitter: subscribers register callbacks; a publisher calls them all when something happens.

### 132. Implement `Promise` basics
```js
class MyPromise {
  constructor(exec) {
    this.state = "pending"; this.value = undefined; this.cbs = [];
    const resolve = (v) => {
      if (this.state !== "pending") return;
      this.state = "fulfilled"; this.value = v; this.cbs.forEach((cb) => cb(v));
    };
    exec(resolve);
  }
  then(cb) {
    return new MyPromise((res) => {
      const run = (v) => res(cb(v));
      this.state === "fulfilled" ? run(this.value) : this.cbs.push(run);
    });
  }
}
```

### 133. Generate a random number between min and max
```js
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
```

### 134. Generate a unique ID
```js
crypto.randomUUID();
const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
```

### 135. Shuffle an array (Fisher-Yates)
```js
const shuffle = (a) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
```

### 136. Format a date
```js
new Date().toLocaleDateString("en-IN"); // 26/11/2026
new Date().toISOString().slice(0, 10);  // 2026-11-26
```

### 137. Convert a string to a number safely
```js
Number("42");   // 42
+"42";          // 42
parseInt("42px"); // 42
Number("abc");  // NaN
```

### 138. Check data types correctly
```js
Array.isArray([]);                       // true
Object.prototype.toString.call(null);    // "[object Null]"
typeof "a";                              // "string"
```

### 139. Deep freeze an object
```js
const deepFreeze = (o) => {
  Object.values(o).forEach((v) => typeof v === "object" && v && deepFreeze(v));
  return Object.freeze(o);
};
```

### 140. Implement a Stack and a Queue
```js
class Stack {
  items = [];
  push(x) { this.items.push(x); }
  pop() { return this.items.pop(); }
  peek() { return this.items.at(-1); }
}
class Queue {
  items = [];
  enqueue(x) { this.items.push(x); }
  dequeue() { return this.items.shift(); }
}
```

---

## 9. Common Algorithm Questions

### 141. Valid parentheses
Use a stack; push openers, pop on closers and check the pair.
```js
const valid = (s) => {
  const map = { ")": "(", "]": "[", "}": "{" }, st = [];
  for (const c of s) {
    if ("([{".includes(c)) st.push(c);
    else if (st.pop() !== map[c]) return false;
  }
  return st.length === 0;
};
valid("{[()]}"); // true
```

### 142. Check if two arrays are equal
```js
const eq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
```

### 143. Find GCD and LCM
```js
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a * b) / gcd(a, b);
```

### 144. Convert decimal to binary
```js
(10).toString(2); // "1010"
parseInt("1010", 2); // 10
```

### 145. Count words in a sentence
```js
const words = (s) => s.trim().split(/\s+/).length;
```

### 146. Longest common prefix
```js
const lcp = (strs) => {
  let p = strs[0];
  for (const s of strs) while (!s.startsWith(p)) p = p.slice(0, -1);
  return p;
};
lcp(["flower", "flow", "flight"]); // "fl"
```

### 147. Merge two sorted arrays
```js
const merge = (a, b) => {
  const r = []; let i = 0, j = 0;
  while (i < a.length && j < b.length) r.push(a[i] < b[j] ? a[i++] : b[j++]);
  return [...r, ...a.slice(i), ...b.slice(j)];
};
```

### 148. Quick sort
```js
const quick = (a) => {
  if (a.length < 2) return a;
  const [p, ...rest] = a;
  return [...quick(rest.filter((x) => x < p)), p, ...quick(rest.filter((x) => x >= p))];
};
```

### 149. Implement a linked list (add, print)
```js
class Node { constructor(v) { this.val = v; this.next = null; } }
class LinkedList {
  head = null;
  add(v) {
    const n = new Node(v);
    if (!this.head) return (this.head = n);
    let c = this.head;
    while (c.next) c = c.next;
    c.next = n;
  }
}
```

### 150. Reverse a linked list
```js
const reverseList = (head) => {
  let prev = null, cur = head;
  while (cur) { [cur.next, prev, cur] = [prev, cur, cur.next]; }
  return prev;
};
```
