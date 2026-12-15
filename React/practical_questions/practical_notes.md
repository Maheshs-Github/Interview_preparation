# JavaScript `fetch()` API & Error Handling — Complete Session Notes

## 1. Free APIs for Prototyping (No Auth Required)
* **DummyJSON:** `https://dummyjson.com` (also `/products`, `/posts`, `/todos`, `/recipes`)
* **JSONPlaceholder:** `https://typicode.com`
* **Fake Store API:** `https://fakestoreapi.com`

---

## 2. How `fetch()` Works (Two-Step Process)
1. **`fetch(url)`** returns a Promise that resolves to a raw `Response` object (metadata like `status`, `ok`, and `headers`).
2. **`res.json()`** returns a second Promise that reads and parses the response body into usable JavaScript data.

### Production-Ready `async / await` Pattern
```javascript
const getUsers = async () => {
  try {
    const res = await fetch("https://dummyjson.com");

    // fetch() does NOT reject on 404/500 errors, so check res.ok manually
    if (!res.ok) {
      throw new Error(`HTTP Error! Status: \${res.status}`);
    }

    const data = await res.json();
    console.log("Users:", data.users);
  } catch (err) {
    console.error("Request failed:", err.message);
  }
};

getUsers();
```

### Promise Chaining (`.then()`) Pattern
```javascript
fetch("https://dummyjson.com")
  .then((res) => {
    if (!res.ok) {
      throw new Error(`HTTP Error! Status: \${res.status}`);
    }
    return res.json();
  })
  .then((data) => console.log("Users:", data.users))
  .catch((err) => console.error("Request failed:", err.message));
```

---

## 3. Errors We Hit & How to Fix Them

| Error / Behavior | Cause | Fix |
| :--- | :--- | :--- |
| `Violates Content Security Policy (CSP)` | Running `fetch()` in the console of a strict site (like `chatgpt.com`) that blocks external domains via `connect-src`. | Run tests in an `about:blank` tab, a `localhost` project, or CodePen/JSFiddle. |
| `SyntaxError: Unexpected token '<', "<!DOCTYPE "...` | Hitting a root domain (`https://dummyjson.com`) or a typo endpoint (`/uses` -> `404`), which returns an HTML page instead of JSON. | Use the exact JSON endpoint (`/users`) and check `if (!res.ok)` before calling `res.json()`. |
| `SyntaxError: Unexpected token '.'` | Placing a semicolon `;` between `.then()` calls, breaking the Promise chain. | Remove semicolons between chained `.then()` and `.catch()` methods. |
| Next `.then()` receives `undefined` | Using curly braces `{ res.json() }` in an arrow function without the `return` keyword. | Either write `{ return res.json(); }` or use an implicit return `(res) => res.json()`. |
| `Promise {<pending>}` in console | Normal behavior—the browser logs the pending Promise immediately while the network request is still in flight. | Wait for the `console.log()` inside `.then()` or `async` to print once resolved. |

---

## 4. `return` vs. `throw` in Promise Chains

| Behavior | `return "Error..."` | `throw new Error("...")` |
| :--- | :--- | :--- |
| **Promise State** | **Fulfilled** (Treated as a success) | **Rejected** (Treated as a failure) |
| **Execution Flow** | Passes the string into the **next `.then()`** (which can crash UI code expecting an object/array). | **Skips all remaining `.then()` blocks** and jumps straight to **`.catch()`**. |
| **Debugging Info** | Just a plain string with no location details. | Creates a full `Error` object with file and line numbers (stack trace). |

---

## 5. Inside the `Error` Object (`new Error()`)
When you throw `new Error("Something went wrong")`, JavaScript creates an object with built-in (non-enumerable) properties:

* **`err.message`**: The exact string passed into `new Error(...)` (use this for clean UI/console logs without duplicating `"Error:"`).
* **`err.name`**: The error type (e.g., `"Error"`, `"SyntaxError"`, `"TypeError"`).
* **`err.stack`**: The call stack showing the exact file and line number where the error occurred.

### Why `console.log(err)` Looks Like a String
* Chrome DevTools automatically formats `Error` instances using `.toString()` plus the stack trace instead of printing `{ ... }` braces.
* Use **`console.dir(err)`** in DevTools if you want to inspect the expandable `Error` object properties directly.
