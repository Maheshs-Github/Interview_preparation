# React Interview Questions and Answers (Theory, In Depth)

Answers are written as points you can speak in an interview, with examples where they help.

---

## 1. React Basics

### 1. What is React?
- A JavaScript library (not a full framework) for building user interfaces, created by Facebook (Meta).
- Focuses only on the **view layer**: you pick routing, data fetching, and state tools separately.
- **Component-based**: UI is split into small, reusable pieces.
- **Declarative**: you describe *what* the UI should look like for a given state, and React updates the DOM.
- Uses a **virtual DOM** and an efficient diffing algorithm to minimize real DOM updates.
- Supports one-way data flow, which makes apps predictable.

### 2. Why use React? What are its main features?
- Reusable components reduce duplicate code.
- Virtual DOM + reconciliation gives good performance.
- One-way data flow makes debugging easier.
- Huge ecosystem (React Router, Redux, React Query, Next.js).
- JSX lets you write UI logic and markup together.
- Strong community, and skills transfer to React Native for mobile.

### 3. Library vs framework: is React a library or a framework?
- React is a **library**: it only handles UI rendering.
- Frameworks like Angular come with routing, HTTP, forms, and DI built in.
- With React you assemble your stack (React Router, Axios/React Query, Redux/Zustand).
- Meta-frameworks like **Next.js** and Remix add routing, SSR, and more on top of React.

### 4. What is JSX?
- JavaScript XML: a syntax extension that lets you write HTML-like markup inside JavaScript.
- It is not valid JS by itself; tools like Babel/SWC compile it into `React.createElement` calls (or the newer `jsx()` runtime).
- Expressions go inside `{}`.
```jsx
const name = "Ravi";
const el = <h1 className="title">Hello, {name}!</h1>;
// compiles roughly to:
// React.createElement("h1", { className: "title" }, "Hello, ", name, "!");
```

### 5. What are the JSX rules and differences from HTML?
- A component must return a **single root** element (or a Fragment `<>...</>`).
- Use `className` instead of `class`, `htmlFor` instead of `for`.
- Attributes are camelCase: `onClick`, `tabIndex`, `strokeWidth`.
- All tags must be closed, including `<img />` and `<input />`.
- Inline styles take an object: `style={{ color: "red", fontSize: 16 }}`.
- JS expressions go in `{}`; statements like `if` or `for` do not.

### 6. What is the Virtual DOM?
- A lightweight JavaScript object tree that represents the real DOM.
- Flow: state changes → React builds a new virtual DOM tree → compares it with the previous one (diffing) → computes the minimum changes → applies only those to the real DOM.
- Real DOM updates are expensive (layout, paint), so batching and minimizing them improves performance.
- Note: virtual DOM itself isn't "faster than the DOM"; the benefit is that you write declarative code and React figures out efficient updates.

### 7. What is reconciliation and how does the diffing algorithm work?
- Reconciliation is the process of comparing the new virtual tree with the old one to decide what to update.
- React uses two heuristics to make it O(n):
  - Elements of **different types** produce different trees: `<div>` to `<span>` destroys the old subtree and builds a new one.
  - **Keys** identify which list items are stable across renders.
- Same element type: React keeps the DOM node and only updates changed attributes/props.
- Same component type at the same position: keeps the instance and its state.

### 8. What is React Fiber?
- The reimplementation of React's core algorithm (since React 16).
- Breaks rendering work into small units (fibers) that can be paused, resumed, or prioritized.
- This enables **concurrent features** like `useTransition`, Suspense, and time-slicing.
- Each fiber is a JS object representing a component instance and its work.

### 9. What are the render phase and the commit phase?
- **Render phase**: React calls your components and computes what changed. It is pure and can be paused, restarted, or thrown away (so no side effects here).
- **Commit phase**: React applies changes to the DOM, then runs `useLayoutEffect`, and later `useEffect`. This phase is synchronous.
- That's why side effects belong in `useEffect`/event handlers, not in the component body.

### 10. How do you create a React app? CRA vs Vite?
- Create React App (CRA) is deprecated and no longer recommended.
- **Vite**: fast dev server (native ES modules) and fast builds.
```bash
npm create vite@latest my-app -- --template react
cd my-app && npm install && npm run dev
```
- For SSR/SEO and routing built in, use **Next.js** or a similar framework.

### 11. What is the entry point of a React app?
- `index.html` has a `<div id="root"></div>`.
- `main.jsx` mounts the app:
```jsx
import { createRoot } from "react-dom/client";
createRoot(document.getElementById("root")).render(<App />);
```
- `createRoot` is the React 18+ API (replaced `ReactDOM.render`).

### 12. What is a Single Page Application (SPA)?
- The browser loads one HTML page; JavaScript updates the content without full page reloads.
- Navigation is handled client-side (React Router).
- Pros: fast transitions, app-like feel. Cons: initial bundle size, SEO needs extra work (SSR/SSG).

### 13. What is a React Fragment? Why use it?
- Lets you return multiple elements without adding an extra DOM node.
- Short syntax `<>...</>`; use `<React.Fragment key={id}>` when you need a key.
```jsx
return (
  <>
    <h1>Title</h1>
    <p>Text</p>
  </>
);
```
- Avoids unnecessary wrapper `div`s that can break layouts (e.g. in tables, flex).

### 14. What are the advantages and limitations of React?
- Advantages: reusable components, performance, huge ecosystem, strong tooling, easy testing, one-way data flow.
- Limitations: only the view layer, fast-changing ecosystem, JSX learning curve, SEO needs SSR/SSG, many choices to make (state, routing).

---

## 2. Components, Props, and State

### 15. What are components? Types of components?
- Independent, reusable pieces of UI that return JSX.
- **Function components** (modern standard): plain functions, use Hooks for state and lifecycle.
- **Class components** (legacy): extend `React.Component`, use `this.state` and lifecycle methods. Still supported, rarely written now.
- Component names must start with a capital letter so React doesn't treat them as HTML tags.
```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}</h1>;
}
```

### 16. Functional vs class components?
- Syntax: function vs class with `render()`.
- State/lifecycle: Hooks (`useState`, `useEffect`) vs `this.state`, `componentDidMount`, etc.
- `this` binding problems exist only in classes.
- Hooks make logic reuse easier (custom hooks) vs HOCs/render props in classes.
- Error boundaries still require class components.

### 17. What are props?
- Short for properties: read-only inputs passed from parent to child.
- Data flows **one way** (top-down).
- A component must never modify its own props (they're immutable).
```jsx
function Card({ title, price = 0 }) {   // destructuring + default value
  return <div>{title}: ₹{price}</div>;
}
<Card title="Book" price={299} />
```

### 18. What is state?
- Data owned by a component that can change over time; changing it triggers a re-render.
- Private to the component (unless passed down as props).
- Updated through the setter function from `useState`, never mutated directly.

### 19. Props vs state?
- Props: passed from the parent, read-only, used to configure a component.
- State: managed inside the component, mutable via setter, used for data that changes (inputs, toggles, fetched data).
- Both trigger re-render when they change.
- A child can't change a parent's props, but a parent can pass a callback so the child can request a change.

### 20. What is `children` prop?
- Whatever you put between the opening and closing tags of a component.
- Enables composition (layouts, wrappers, modals).
```jsx
function Card({ children }) {
  return <div className="card">{children}</div>;
}
<Card><h2>Hello</h2><p>Body</p></Card>
```

### 21. What is prop drilling and how do you avoid it?
- Passing props through many intermediate components that don't use them, just to reach a deep child.
- Problems: noisy code, hard to refactor.
- Solutions: Context API, state management libraries (Redux, Zustand), component composition (pass JSX as children), custom hooks.

### 22. What is lifting state up?
- When two sibling components need the same data, move the state to their closest common parent and pass it down via props.
```jsx
function Parent() {
  const [temp, setTemp] = useState(0);
  return (
    <>
      <Input value={temp} onChange={setTemp} />
      <Display value={temp} />
    </>
  );
}
```

### 23. Why shouldn't you mutate state directly?
- React detects changes by **reference comparison**. Mutating in place keeps the same reference, so React may skip the re-render.
- It also breaks features like memoization, time-travel debugging, and concurrent rendering.
- Always create new arrays/objects.
```jsx
// Wrong
user.name = "A"; setUser(user);
items.push(4); setItems(items);

// Right
setUser({ ...user, name: "A" });
setItems([...items, 4]);
```

### 24. Is `setState` synchronous or asynchronous?
- Updates are **batched** and applied after the event handler finishes, so the state variable doesn't change immediately in the current render.
- React 18 batches automatically everywhere (timeouts, promises, native events), not just in React event handlers.
- Use the **functional form** when the new state depends on the previous one.
```jsx
setCount(count + 1);
setCount(count + 1);       // count only increases by 1 total

setCount((c) => c + 1);
setCount((c) => c + 1);    // increases by 2
```

### 25. What triggers a re-render?
- The component's own state changes (setter called with a different value).
- Parent re-renders (children re-render by default, even if props are the same).
- Context value it consumes changes.
- A hook it uses (like a store subscription) changes.
- `useState` bails out if the new value is identical (`Object.is`).

### 26. What are keys in React and why are they important?
- A special `key` prop that helps React identify which list items changed, were added, or removed.
- Must be **unique among siblings** and **stable** (like a database ID).
- Using array index as key is problematic when the list can be reordered, filtered, or inserted into: state can attach to the wrong item and inputs can show wrong values.
```jsx
{users.map((u) => <UserCard key={u.id} user={u} />)}
```
- Keys are not accessible as a prop in the child.

### 27. How do you render lists and handle conditional rendering?
```jsx
// Conditional
{isLoggedIn ? <Dashboard /> : <Login />}
{isAdmin && <AdminPanel />}      // careful: {0 && <X/>} renders "0"
{items.length > 0 && <List />}

// Early return
if (loading) return <Spinner />;

// List
<ul>{todos.map((t) => <li key={t.id}>{t.text}</li>)}</ul>
```

### 28. Controlled vs uncontrolled components?
- **Controlled**: form value is stored in React state; the input shows `value` and updates via `onChange`. React is the single source of truth.
- **Uncontrolled**: the DOM holds the value; you read it via a `ref` when needed.
```jsx
// Controlled
const [name, setName] = useState("");
<input value={name} onChange={(e) => setName(e.target.value)} />

// Uncontrolled
const ref = useRef();
<input defaultValue="A" ref={ref} />   // ref.current.value
```
- Controlled: easy validation and instant feedback. Uncontrolled: less code, good for simple forms and file inputs.

### 29. How do you handle forms in React?
- Use controlled inputs with state, one `onChange` for many fields via `name`.
```jsx
const [form, setForm] = useState({ email: "", password: "" });
const handleChange = (e) =>
  setForm({ ...form, [e.target.name]: e.target.value });
const handleSubmit = (e) => {
  e.preventDefault();
  console.log(form);
};
```
- For larger forms, use **React Hook Form** (fewer re-renders) with Zod/Yup for validation.

### 30. How do events work in React? What are synthetic events?
- React wraps native events in a `SyntheticEvent` for cross-browser consistency.
- Same interface as native: `preventDefault()`, `stopPropagation()`, `target`.
- Handlers are camelCase and receive a function, not a string: `onClick={handleClick}`.
- Since React 17, events attach to the root container (not `document`), and event pooling was removed.
- Don't call the function while passing it:
```jsx
<button onClick={handleClick}>OK</button>        // correct
<button onClick={handleClick()}>OK</button>      // runs on render (bug)
<button onClick={() => handleDelete(id)}>X</button> // when passing args
```

### 31. What is component composition vs inheritance?
- React recommends **composition** (passing components/children as props) over inheritance.
- More flexible and explicit.
```jsx
function Dialog({ title, children }) {
  return <div><h2>{title}</h2>{children}</div>;
}
<Dialog title="Confirm"><p>Are you sure?</p></Dialog>
```

### 32. What are default props and prop validation?
- Function components: use default parameter values (`function A({ size = "md" })`). `defaultProps` on function components is deprecated in newer React.
- Validate with **TypeScript** (preferred) or `PropTypes` (runtime, dev only).
```jsx
import PropTypes from "prop-types";
Card.propTypes = { title: PropTypes.string.isRequired };
```

### 33. What are pure components and what does "pure" mean in React?
- A component is pure if the same props/state always produce the same output with no side effects.
- `React.PureComponent` (class) and `React.memo` (function) skip re-render when props are shallowly equal.
- Render functions should be pure: no mutation of outside variables, no API calls, no random values.

### 34. What is the difference between an element and a component?
- **Element**: a plain object describing what to render (`<div />`, `<Button />`), immutable, cheap.
- **Component**: a function/class that returns elements, can have state and lifecycle.
- A component is the blueprint; elements are the instances React uses to build the tree.

### 35. What is `React.StrictMode`?
- A development-only wrapper that highlights potential problems.
- Double-invokes render functions, state initializers, and effects (mount, unmount, mount again) to expose impure code and missing cleanup.
- Warns about deprecated APIs.
- No effect on production builds.
- If an effect runs twice in dev, it means you need proper cleanup, not that React is broken.

---

## 3. Hooks

### 36. What are Hooks? Why were they introduced?
- Functions (starting with `use`) that let function components use state, lifecycle, context, refs, etc.
- Introduced in React 16.8.
- Problems they solved:
  - Reusing stateful logic was hard (HOCs and render props caused "wrapper hell").
  - Class components had confusing `this` and large lifecycle methods mixing unrelated logic.
- Hooks let you group related logic together and share it with **custom hooks**.

### 37. What are the Rules of Hooks?
- Call hooks only at the **top level**: not inside loops, conditions, or nested functions.
- Call hooks only from **React function components** or **custom hooks**.
- Why: React tracks hooks by their **call order** per render. Changing the order between renders corrupts the state mapping.
- The `eslint-plugin-react-hooks` plugin enforces this.
```jsx
// Wrong
if (loggedIn) { const [x, setX] = useState(0); }

// Right
const [x, setX] = useState(0);
if (!loggedIn) return null;
```

### 38. How does `useState` work?
- Returns `[value, setter]`. Calling the setter schedules a re-render with the new value.
- Initial value is used only on the first render.
- **Lazy initialization** avoids running expensive code every render:
```jsx
const [data, setData] = useState(() => JSON.parse(localStorage.getItem("d")));
```
- Setter accepts a value or an updater function `(prev) => next`.
- For objects/arrays, you must replace, not mutate; `setState` does **not merge** like class `setState`.
```jsx
const [user, setUser] = useState({ name: "A", age: 20 });
setUser((u) => ({ ...u, age: 21 }));
```

### 39. How does `useEffect` work?
- Runs side effects **after** React commits changes to the DOM (after paint, in most cases).
- Side effects: data fetching, subscriptions, timers, manual DOM changes, logging.
- Signature: `useEffect(setup, dependencies)`; `setup` may return a **cleanup** function.
- Dependency array behavior:
  - No array: runs after **every** render.
  - `[]`: runs once after mount (and cleanup on unmount).
  - `[a, b]`: runs on mount and whenever `a` or `b` changes.
```jsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);   // cleanup
}, []);
```

### 40. When does the cleanup function in `useEffect` run?
- Before the effect runs again (when dependencies change).
- When the component unmounts.
- Use it to remove listeners, clear timers, cancel requests, and unsubscribe, otherwise you leak memory or get duplicate listeners.
```jsx
useEffect(() => {
  const onResize = () => setW(window.innerWidth);
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);
}, []);
```

### 41. How do you fetch data in `useEffect`? How to avoid race conditions?
```jsx
useEffect(() => {
  const controller = new AbortController();
  async function load() {
    try {
      const res = await fetch(`/api/users/${id}`, { signal: controller.signal });
      if (!res.ok) throw new Error(res.status);
      setUser(await res.json());
    } catch (e) {
      if (e.name !== "AbortError") setError(e);
    }
  }
  load();
  return () => controller.abort();   // cancels stale request
}, [id]);
```
- Without cleanup, a slow earlier response may overwrite a newer one (race condition).
- Note: `useEffect(async () => ...)` is not allowed because effects must return a cleanup function or nothing, not a promise. Define an inner async function.
- In real apps, prefer **TanStack Query/SWR** for caching, retries, and deduplication.

### 42. What is the dependency array and what happens if you get it wrong?
- It tells React which values the effect depends on.
- Missing dependency → **stale closure**: the effect uses an old value.
- Object/array/function dependencies created inline change every render → effect runs every time.
- Fixes: include all used values, move functions inside the effect, memoize with `useCallback`/`useMemo`, or use functional state updates.
```jsx
// Stale: always logs 0
useEffect(() => {
  const id = setInterval(() => console.log(count), 1000);
  return () => clearInterval(id);
}, []);
```

### 43. What are stale closures in hooks?
- A function captures the variables from the render in which it was created. If it runs later (timer, listener), it sees **old values**.
- Fixes:
  - Add the value to dependencies.
  - Use functional updates: `setCount(c => c + 1)`.
  - Use a `ref` to hold the latest value.

### 44. `useEffect` vs `useLayoutEffect`?
- `useEffect`: runs asynchronously **after** the browser paints. Best for most side effects.
- `useLayoutEffect`: runs synchronously **after DOM mutations but before paint**. Blocks painting.
- Use `useLayoutEffect` when you must read layout (size/position) and update before the user sees it, to avoid flicker (tooltips, measuring).
- Doesn't run on the server (warns during SSR).

### 45. What does `useRef` do? Use cases?
- Returns a mutable object `{ current: value }` that **persists across renders** without causing re-render when changed.
- Use cases:
  - Access DOM nodes (`focus()`, scroll, measure).
  - Store mutable values: timer IDs, previous values, latest callback.
  - Track "is mounted" or "first render".
```jsx
const inputRef = useRef(null);
useEffect(() => inputRef.current.focus(), []);
return <input ref={inputRef} />;
```
- Don't read/write `ref.current` during rendering (breaks purity); do it in effects/handlers.

### 46. `useState` vs `useRef`?
- Changing state re-renders; changing `ref.current` does not.
- Use state for data shown in the UI; refs for values that don't affect rendering.

### 47. What is `useMemo`?
- Caches the **result** of a calculation between renders; recomputes only when dependencies change.
- Use for expensive computations or to keep stable object/array references passed to memoized children.
```jsx
const sorted = useMemo(() => [...items].sort(compare), [items]);
```
- It's a performance hint, not a guarantee; don't use it everywhere, as the memo itself has a cost.

### 48. What is `useCallback`?
- Caches a **function** reference between renders (same as `useMemo(() => fn, deps)`).
- Useful when passing callbacks to `React.memo` children or as effect dependencies, so they don't change every render.
```jsx
const handleDelete = useCallback((id) => setItems((i) => i.filter((x) => x.id !== id)), []);
```
- Without `React.memo` on the child, `useCallback` gives no benefit.

### 49. `useMemo` vs `useCallback` vs `React.memo`?
- `useMemo`: memoizes a computed **value**.
- `useCallback`: memoizes a **function**.
- `React.memo`: memoizes a whole **component** (skips re-render if props are shallowly equal).

### 50. What is `useContext`? How does Context API work?
- Lets you share data (theme, auth, language) across the tree without prop drilling.
- Steps: `createContext` → wrap with `Provider` → read with `useContext`.
```jsx
const ThemeContext = createContext("light");

function App() {
  const [theme, setTheme] = useState("dark");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Page />
    </ThemeContext.Provider>
  );
}
function Button() {
  const { theme } = useContext(ThemeContext);
  return <button className={theme}>Click</button>;
}
```
- In React 19 you can render `<ThemeContext value={...}>` directly without `.Provider`.

### 51. What are the performance pitfalls of Context?
- **Every consumer re-renders** when the context value changes (even if it only uses part of it).
- Passing a new object literal as `value` each render triggers consumer re-renders: memoize it with `useMemo`.
- Mitigation: split contexts by concern (e.g. separate `ThemeContext` and `UserContext`), keep state close to where it's used, or use Redux/Zustand for frequently changing global state.

### 52. What is `useReducer`? When to use it over `useState`?
- State management using a reducer function `(state, action) => newState`.
- Good for complex state logic, multiple related values, or when next state depends on the previous in complicated ways.
```jsx
function reducer(state, action) {
  switch (action.type) {
    case "inc": return { count: state.count + 1 };
    case "dec": return { count: state.count - 1 };
    default: return state;
  }
}
const [state, dispatch] = useReducer(reducer, { count: 0 });
<button onClick={() => dispatch({ type: "inc" })}>+</button>
```
- Dispatch is stable (doesn't change between renders); reducers are easy to test.
- Combine with Context for a mini-Redux.

### 53. What is a custom hook? Example?
- A function whose name starts with `use` that calls other hooks to reuse stateful logic.
- Each call gets its own independent state (they share logic, not state).
```jsx
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initial;
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}
```
- Common examples: `useFetch`, `useToggle`, `useWindowSize`, `useOnClickOutside`.

### 54. What is `useImperativeHandle`?
- Customizes what a parent can access through a `ref` on a child, exposing only chosen methods instead of the whole DOM node.
```jsx
const Input = forwardRef((props, ref) => {
  const inner = useRef();
  useImperativeHandle(ref, () => ({ focus: () => inner.current.focus() }));
  return <input ref={inner} />;
});
```
- Use sparingly; prefer declarative props. In React 19, `ref` can be passed as a regular prop to function components, so `forwardRef` is no longer required.

### 55. What is `forwardRef`?
- Lets a component pass a `ref` it receives down to a child DOM element.
- Needed in React 18 and earlier because `ref` isn't a normal prop. (React 19 accepts `ref` as a prop.)
```jsx
const FancyInput = forwardRef((props, ref) => <input ref={ref} {...props} />);
const r = useRef();
<FancyInput ref={r} />;
```

### 56. What is `useTransition` and `useDeferredValue`?
- React 18 concurrent features to keep the UI responsive during heavy updates.
- `useTransition`: mark a state update as **non-urgent**; urgent updates (typing) stay smooth.
```jsx
const [isPending, startTransition] = useTransition();
const onChange = (e) => {
  setQuery(e.target.value);                    // urgent
  startTransition(() => setFiltered(filter(e.target.value))); // non-urgent
};
```
- `useDeferredValue(value)`: returns a lagging version of a value that updates after urgent work, useful when you don't control the state setter.

### 57. What are `useId`, `useSyncExternalStore`, and `useDebugValue`?
- `useId`: generates stable unique IDs consistent between server and client (for accessibility attributes like `htmlFor`).
- `useSyncExternalStore`: subscribe to an external store (Redux, browser APIs) safely with concurrent rendering.
- `useDebugValue`: shows a label for custom hooks in React DevTools.

### 58. How do you get the previous value of state/props?
- Use a ref updated in an effect.
```jsx
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => { ref.current = value; });
  return ref.current;   // value from the previous render
}
```

### 59. How do you run code only once on mount / only on update?
- Mount only: `useEffect(() => {...}, [])`.
- Skip first render (run on updates only): track with a ref.
```jsx
const first = useRef(true);
useEffect(() => {
  if (first.current) { first.current = false; return; }
  doSomething();
}, [value]);
```
- Remember StrictMode runs effects twice in development; write idempotent effects with cleanup.

### 60. How do you replicate class lifecycle methods with hooks?
- `componentDidMount` → `useEffect(() => {...}, [])`
- `componentDidUpdate` → `useEffect(() => {...}, [deps])`
- `componentWillUnmount` → cleanup function returned from `useEffect`
- `shouldComponentUpdate` → `React.memo`
- `getDerivedStateFromError` / `componentDidCatch` → still need a class (error boundary)

---

## 4. Lifecycle and Rendering

### 61. What are the lifecycle phases of a React component?
- **Mounting**: component is created and inserted into the DOM.
- **Updating**: re-render due to props/state/context changes.
- **Unmounting**: component is removed from the DOM.
- **Error handling**: catching errors from descendants (class only).
- Class methods: `constructor`, `render`, `componentDidMount`, `componentDidUpdate`, `componentWillUnmount`, `shouldComponentUpdate`, `getDerivedStateFromProps`, `getSnapshotBeforeUpdate`, `componentDidCatch`.
- Function components map these onto `useEffect`.

### 62. What is an Error Boundary?
- A class component that catches JavaScript errors in its child tree during rendering, lifecycle methods, and constructors, and shows a fallback UI instead of crashing the whole app.
- Uses `static getDerivedStateFromError` (render fallback) and `componentDidCatch` (log error).
- It does **not** catch errors in: event handlers, async code (`setTimeout`, promises), server-side rendering, or errors thrown in the boundary itself.
```jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) { console.error(error, info); }
  render() {
    return this.state.hasError ? <h2>Something went wrong</h2> : this.props.children;
  }
}
<ErrorBoundary><App /></ErrorBoundary>
```
- Libraries like `react-error-boundary` provide a hook-friendly version.

### 63. What are Portals?
- Render children into a DOM node **outside** the parent component's DOM hierarchy, while still behaving like a normal React child (events bubble through the React tree).
- Used for modals, tooltips, dropdowns, toasts, to avoid `overflow: hidden` or `z-index` problems.
```jsx
import { createPortal } from "react-dom";
function Modal({ children }) {
  return createPortal(<div className="modal">{children}</div>, document.body);
}
```

### 64. What are Suspense and `React.lazy`?
- `React.lazy` loads a component only when it's needed (code splitting); `Suspense` shows a fallback while it loads.
```jsx
const Dashboard = React.lazy(() => import("./Dashboard"));

<Suspense fallback={<Spinner />}>
  <Dashboard />
</Suspense>
```
- Suspense also works with data fetching in libraries/frameworks that support it (React Query, Relay, Next.js, and the `use` hook in React 19).
- Reduces initial bundle size and improves load time.

### 65. What is code splitting?
- Breaking the bundle into smaller chunks loaded on demand.
- Techniques: route-based splitting (`React.lazy` per route), component-based splitting (heavy charts/editors), dynamic `import()`.
- Benefits: faster first load, less unused JS.

### 66. What is the difference between mounting, rendering, and re-rendering?
- **Rendering**: React calling your component function to get JSX (computing the UI description).
- **Mounting**: first time the component is added to the DOM.
- **Re-rendering**: calling the component function again after a change. It doesn't always mean the DOM changes, because React compares and updates only what differs.

### 67. Why does a child re-render when its parent re-renders?
- By default React re-renders all children when the parent renders, regardless of whether their props changed.
- This is usually cheap. If it becomes a problem, wrap the child in `React.memo`, and keep prop references stable using `useCallback`/`useMemo`.
- Or restructure: move state down closer to where it's used, or pass components as `children` so they aren't re-created.

### 68. What are automatic batching and concurrent rendering (React 18)?
- **Automatic batching**: multiple state updates in the same tick are grouped into one re-render, even inside `setTimeout`, promises, and native handlers.
- **Concurrent rendering**: React can interrupt, pause, and prioritize rendering work, keeping the UI responsive. Enabled by `createRoot`.
- Enables `useTransition`, `useDeferredValue`, streaming SSR, and Suspense improvements.
- `flushSync` can force synchronous updates in rare cases.

### 69. What are the new features in React 18 and 19?
- **React 18**: `createRoot`, automatic batching, transitions, `useId`, `useSyncExternalStore`, Suspense on the server (streaming SSR).
- **React 19**:
  - **Actions** with `useActionState`, `useFormStatus`, and `useOptimistic` for forms and mutations.
  - The **`use`** API to read promises and context during render (with Suspense).
  - `ref` as a regular prop (less need for `forwardRef`), and `<Context>` usable as a provider.
  - Document metadata (`<title>`, `<meta>`) support in components.
  - Stable **Server Components** support in frameworks.
- The **React Compiler** can auto-memoize components, reducing manual `useMemo`/`useCallback`.

### 70. What are Server Components?
- Components that run **only on the server** and send rendered output to the client, with zero client-side JavaScript for those components.
- Can access databases/files directly and keep secrets on the server.
- Client Components (marked with `"use client"`) handle interactivity (state, effects, events).
- Used via frameworks like Next.js (App Router).

### 71. CSR vs SSR vs SSG vs ISR?
- **CSR** (Client-Side Rendering): browser downloads JS and renders the UI. Simple, but slower first paint and weaker SEO.
- **SSR** (Server-Side Rendering): HTML generated on each request, then **hydrated** on the client. Better SEO and first paint.
- **SSG** (Static Site Generation): HTML generated at build time. Fastest, best for content that rarely changes.
- **ISR** (Incremental Static Regeneration): static pages that get regenerated in the background at intervals (Next.js).

### 72. What is hydration?
- After SSR sends HTML, React "hydrates" it: attaches event listeners and state to the existing DOM instead of rebuilding it.
- Hydration mismatch errors happen when server and client output differ (e.g. using `Date.now()`, `window`, or random values during render).
- Fix: render dynamic values in `useEffect`, or use `suppressHydrationWarning` sparingly.

---

## 5. Performance Optimization

### 73. How do you optimize React performance?
- Prevent needless re-renders: `React.memo`, `useMemo`, `useCallback`, state colocation.
- **Code splitting** with `React.lazy`/dynamic imports.
- **Virtualize** long lists (`react-window`, `react-virtualized`, TanStack Virtual).
- Use stable, unique **keys**.
- Debounce/throttle expensive handlers.
- Avoid creating heavy objects/functions in render; avoid unnecessary context updates.
- Optimize images (lazy loading, WebP), and use production builds.
- Measure first with **React DevTools Profiler** before optimizing.

### 74. What is `React.memo`?
- A higher-order component that skips re-rendering if the props are **shallowly equal** to the previous props.
```jsx
const Item = React.memo(function Item({ name, onSelect }) {
  console.log("render", name);
  return <li onClick={onSelect}>{name}</li>;
});
```
- Won't help if you pass new object/array/function props each render (new reference each time). Pair it with `useMemo`/`useCallback`.
- A custom comparison function can be passed as the second argument.

### 75. Why is `React.memo` sometimes not working?
- Props include inline objects, arrays, or functions recreated every render (`style={{...}}`, `onClick={() => ...}`).
- Child consumes a Context that changes.
- Parent passes `children` as new JSX elements each time.
- Fix: stabilize references with `useCallback`/`useMemo`, or restructure state.

### 76. When should you NOT use `useMemo`/`useCallback`?
- For cheap calculations: the memoization overhead can exceed the savings.
- When the child isn't memoized, so the stable reference does nothing.
- Premature optimization adds complexity. Profile first; also the React Compiler may handle this automatically.

### 77. What is list virtualization (windowing)?
- Rendering only the items visible in the viewport (plus a small buffer) instead of thousands of DOM nodes.
- Libraries: `react-window`, `react-virtuoso`, `@tanstack/react-virtual`.
- Dramatically reduces DOM size and memory for long lists/tables.

### 78. How do you avoid unnecessary re-renders with state placement?
- **Colocate state**: keep state in the lowest component that needs it.
- Split a big component so frequently changing state affects only a small subtree.
- Pass expensive subtrees as `children` so they aren't re-rendered by the wrapper's state change.
```jsx
function Wrapper({ children }) {
  const [x, setX] = useState(0);        // changes often
  return <div onMouseMove={(e) => setX(e.clientX)}>{children}</div>;
}
<Wrapper><HeavyTree /></Wrapper>        // HeavyTree isn't re-rendered
```

### 79. How do you profile a React app?
- React DevTools **Profiler**: record interactions, see which components rendered, why, and how long.
- "Highlight updates when components render" option.
- Chrome Performance tab and Lighthouse for overall page performance.
- `why-did-you-render` library to detect avoidable re-renders.

### 80. What are some common causes of memory leaks in React?
- Missing cleanup for timers, subscriptions, event listeners, or WebSockets.
- Setting state after a component has unmounted (old warning) from uncancelled async work.
- Holding large data in closures or global stores unnecessarily.
- Fix: cleanup functions in `useEffect`, `AbortController`, and unsubscribing.

---

## 6. State Management

### 81. What are the ways to manage state in React?
- Local state: `useState`, `useReducer`.
- Shared via props / lifting state up.
- Context API for low-frequency global values (theme, auth).
- External stores: **Redux Toolkit**, **Zustand**, **Jotai**, **Recoil**, MobX.
- Server state: **TanStack Query (React Query)**, SWR, RTK Query.
- URL state (search params) and form state (React Hook Form).
- Rule of thumb: keep state as local as possible; separate **server state** from **client state**.

### 82. What is Redux and how does it work?
- A predictable state container with a single **store** holding global state.
- Flow (one-way): UI dispatches an **action** → **reducer** (pure function) computes new state → store updates → subscribed components re-render.
- Three principles: single source of truth, state is read-only (change only via actions), changes made with pure reducers.
```js
const counterReducer = (state = 0, action) => {
  switch (action.type) {
    case "inc": return state + 1;
    default: return state;
  }
};
```

### 83. What is Redux Toolkit (RTK)? Why use it?
- The official, recommended way to write Redux: less boilerplate.
- `configureStore`, `createSlice` (reducers + actions together), `createAsyncThunk`, and RTK Query.
- Uses **Immer**, so you can "mutate" state in reducers and it produces immutable updates safely.
```js
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; },   // Immer handles immutability
  },
});
export const { increment } = counterSlice.actions;
export const store = configureStore({ reducer: { counter: counterSlice.reducer } });

// component
const value = useSelector((s) => s.counter.value);
const dispatch = useDispatch();
<button onClick={() => dispatch(increment())}>+</button>
```

### 84. How do you handle async operations in Redux?
- **Thunks** (`createAsyncThunk`): functions that dispatch actions before/after async calls.
```js
export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const res = await fetch("/api/users");
  return res.json();
});
// handled in extraReducers: pending / fulfilled / rejected
```
- Alternatives: RTK Query (built-in data fetching and caching), Redux Saga (generator-based, complex flows).

### 85. What is middleware in Redux?
- Code that sits between dispatching an action and the reducer: for logging, async logic, analytics, error reporting.
- Examples: `redux-thunk` (default in RTK), `redux-logger`, `redux-saga`.

### 86. Context API vs Redux?
- Context: built in, simple, good for rarely changing values; all consumers re-render on any value change; no devtools/middleware.
- Redux: structured, middleware, DevTools/time-travel, selectors prevent needless re-renders, scales to large apps; more setup (reduced by RTK).
- Context isn't a state management system by itself; it's a transport mechanism for values.

### 87. What is Zustand? Why do people use it?
- Small, hook-based global store with minimal boilerplate and no Provider needed.
- Components subscribe to slices of state, so only they re-render on those changes.
```js
const useStore = create((set) => ({
  count: 0,
  inc: () => set((s) => ({ count: s.count + 1 })),
}));
const count = useStore((s) => s.count);
```

### 88. What is server state vs client state? Why React Query?
- **Client state**: UI state owned by the app (modal open, form inputs, theme).
- **Server state**: data from an API that can become stale and is shared (users, products).
- TanStack Query gives caching, background refetch, deduplication, retries, pagination, optimistic updates, and loading/error states for free.
```jsx
const { data, isLoading, error } = useQuery({
  queryKey: ["users"],
  queryFn: () => fetch("/api/users").then((r) => r.json()),
});
```

### 89. What are selectors and why use them?
- Functions that read/derive data from the store (`state => state.cart.items`).
- With `useSelector`, the component re-renders only when the selected value changes.
- Memoized selectors (`createSelector` from Reselect) avoid recomputing derived data.

### 90. What is immutability and why does React rely on it?
- Never modify existing objects/arrays; create copies with changes.
- React and Redux detect changes by reference equality, which is fast; mutation would hide changes.
- Tools: spread, `map/filter/slice`, `structuredClone`, Immer.
```jsx
setTodos((t) => t.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));
setTodos((t) => t.filter((x) => x.id !== id));
```

---

## 7. Patterns, Routing, and Data

### 91. What is a Higher-Order Component (HOC)?
- A function that takes a component and returns a new component with extra behavior.
- Used for cross-cutting concerns: auth checks, logging, theming. (`connect` in old Redux, `withRouter` in old React Router.)
```jsx
function withAuth(Component) {
  return function Wrapped(props) {
    const { user } = useAuth();
    return user ? <Component {...props} /> : <Navigate to="/login" />;
  };
}
const Dashboard = withAuth(DashboardPage);
```
- Downsides: wrapper hell, prop name collisions. Custom hooks are usually preferred now.

### 92. What is the render props pattern?
- A component takes a function prop that returns JSX, so it can share logic while letting the caller decide what to render.
```jsx
<MouseTracker render={({ x, y }) => <p>{x}, {y}</p>} />
```
- Mostly replaced by custom hooks, but still seen in libraries.

### 93. What are common React design patterns?
- **Container/Presentational** (logic vs UI), now mostly replaced by hooks.
- **Compound components** (`<Tabs><Tabs.Tab/></Tabs>`) sharing implicit state via context.
- **Custom hooks** for logic reuse.
- **Controlled components**, **HOC**, **render props**, **provider pattern**.
- **Composition** with `children`.

### 94. What is React Router? Key concepts (v6+)?
- Library for client-side routing in SPAs.
- `BrowserRouter` (history API), `Routes`/`Route` (match path to element), `Link`/`NavLink` (navigate without reload), `Outlet` (render nested route), `useNavigate`, `useParams`, `useLocation`, `useSearchParams`.
```jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="users/:id" element={<User />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
</BrowserRouter>

function User() {
  const { id } = useParams();
  const navigate = useNavigate();
  return <button onClick={() => navigate("/")}>Back {id}</button>;
}
```

### 95. How do you create protected (private) routes?
```jsx
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
}
<Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
```
- Client-side protection is only UX; the real security check must happen on the server for every API call.

### 96. `Link` vs `<a>` vs `NavLink`?
- `<a href>`: full page reload.
- `Link`: client-side navigation, no reload.
- `NavLink`: like `Link` but knows if it's active, so you can style the current route.

### 97. How do you do lazy loading of routes?
```jsx
const Admin = React.lazy(() => import("./pages/Admin"));
<Route path="/admin" element={
  <Suspense fallback={<Spinner />}><Admin /></Suspense>
} />
```

### 98. How do you handle authentication in a React app (MERN)?
- User logs in → server verifies credentials → returns a **JWT** (or sets a session cookie).
- Storage options:
  - **HttpOnly, Secure, SameSite cookie**: not readable by JS, safer against XSS (preferred).
  - `localStorage`: simple but exposed to XSS.
- Attach the token via an Axios interceptor or `Authorization` header.
- Keep auth state in Context/Redux; protect routes; refresh tokens on expiry.
- Always enforce authorization on the backend.

### 99. How do you fetch data in React? Best practices?
- `useEffect` + `fetch/axios` for simple cases (handle loading, error, cancellation).
- Prefer **TanStack Query/SWR/RTK Query** for caching and sync.
- With frameworks: loaders (React Router), Server Components/`fetch` (Next.js).
- Always handle three states: loading, error, success.
```jsx
if (isLoading) return <Spinner />;
if (error) return <p>Error: {error.message}</p>;
return <List data={data} />;
```

### 100. How do you handle errors from API calls in the UI?
- `try/catch` with error state; show messages/toasts.
- Check `res.ok` with fetch (it doesn't reject on 404/500). Axios rejects on non-2xx.
- Use error boundaries for render errors, and global handling via Axios interceptors (e.g. redirect to login on 401).

### 101. Axios vs fetch in React?
- Fetch: built in, needs manual JSON parsing and `res.ok` checks.
- Axios: auto JSON, interceptors, timeouts, easy cancel, rejects on HTTP errors, upload progress.

### 102. How do you handle forms and validation at scale?
- **React Hook Form**: uncontrolled-by-default (refs), fewer re-renders, simple API.
- Schema validation with **Zod** or **Yup** via a resolver.
```jsx
const { register, handleSubmit, formState: { errors } } = useForm();
<input {...register("email", { required: "Email is required" })} />
{errors.email && <span>{errors.email.message}</span>}
```

---

## 8. Advanced Topics

### 103. How does `ref` work and when do you use it?
- Gives direct access to a DOM node or holds a mutable value outside the render cycle.
- Valid uses: focus management, text selection, scroll position, media playback, integrating third-party DOM libraries.
- Avoid using refs to drive UI that should be state.

### 104. What is `dangerouslySetInnerHTML`?
- Injects raw HTML into an element; named so because it opens the door to **XSS** attacks.
- Only use with sanitized content (e.g. DOMPurify).
```jsx
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }} />
```
- React escapes values in JSX `{}` by default, which protects against XSS.

### 105. How does React prevent XSS? What other security practices apply?
- JSX escapes embedded values by default.
- Avoid `dangerouslySetInnerHTML`, `eval`, and untrusted `href="javascript:..."` values.
- Validate/sanitize user content, use CSP headers, HttpOnly cookies, keep dependencies updated (`npm audit`).
- Never put secrets in frontend env variables (they ship to the browser).

### 106. What is the difference between `createElement` and `cloneElement`?
- `createElement(type, props, ...children)`: creates a new element (what JSX compiles to).
- `cloneElement(element, newProps)`: copies an existing element with merged props. Rarely needed; prefer composition or context.

### 107. What are `React.Children` utilities?
- Helpers to work with `props.children` safely: `Children.map`, `Children.count`, `Children.toArray`, `Children.only`.
- Used rarely; render props or context are often better.

### 108. What is `key` used for beyond lists?
- Changing a component's `key` makes React **unmount and remount** it, resetting its state.
```jsx
<Profile key={userId} userId={userId} />   // state resets when user changes
```

### 109. How do you reset component state?
- Change its `key`.
- Or manage reset explicitly (set state back to initial values).
- Avoid copying props into state (`useState(props.x)`); derive values during render, or use a key to reset.

### 110. What is derived state and what is the anti-pattern?
- Anti-pattern: copying props to state and trying to keep them in sync with effects.
- Better: compute values during render from props/state.
```jsx
// Bad
const [fullName, setFullName] = useState(first + " " + last);
useEffect(() => setFullName(first + " " + last), [first, last]);

// Good
const fullName = first + " " + last;
```
- You Might Not Need an Effect: avoid effects for data transformation or responding to events; use them only to sync with external systems.

### 111. What is "You might not need an Effect"?
- Effects are for synchronizing with **external systems** (network, DOM APIs, timers).
- Don't use effects to: compute derived values, handle user events, reset state on prop change (use `key`), or chain state updates.
- Fewer effects mean fewer bugs and fewer extra renders.

### 112. What are uncontrolled components with `defaultValue` and `FormData`?
```jsx
function onSubmit(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  console.log(data);
}
<form onSubmit={onSubmit}><input name="email" defaultValue="" /></form>
```
- No state per keystroke; React 19 form `action` props also work with `FormData`.

### 113. What are React 19 Actions, `useActionState`, `useOptimistic`?
- **Actions**: async functions passed to `<form action={fn}>` that React tracks (pending, error, reset).
- `useActionState(action, initial)`: returns `[state, formAction, isPending]` for form submissions.
- `useOptimistic`: show an immediate optimistic UI while the request is in flight, reverting if it fails.
- `useFormStatus`: lets child components read the parent form's pending state.

### 114. What is the `use` API in React 19?
- Reads a **promise** or **context** during render.
- With a promise, the component suspends until it resolves (works with `Suspense`); unlike hooks, it can be called conditionally.
```jsx
function Comments({ commentsPromise }) {
  const comments = use(commentsPromise);
  return comments.map((c) => <p key={c.id}>{c.text}</p>);
}
```

### 115. What is the React Compiler?
- A build-time tool that automatically memoizes components and values, so you rarely need manual `useMemo`/`useCallback`/`React.memo`.
- It relies on components following the Rules of React (pure render, no mutation).

### 116. How do you test React components?
- **Jest** or **Vitest** as test runner, **React Testing Library (RTL)** for rendering and querying like a user would.
- Test behavior, not implementation details: query by role/text, simulate events, assert on what the user sees.
- Mock APIs with **MSW**; end-to-end with Cypress or Playwright.
```jsx
test("increments counter", async () => {
  render(<Counter />);
  await userEvent.click(screen.getByRole("button", { name: /increment/i }));
  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});
```

### 117. What are TypeScript benefits in React?
- Typed props/state catch bugs at compile time, better autocomplete, self-documenting components.
```tsx
type Props = { title: string; count?: number };
function Card({ title, count = 0 }: Props) { ... }
const [user, setUser] = useState<User | null>(null);
```

### 118. What is the recommended folder structure for a React project?
- Group by **feature** for larger apps:
```
src/
  features/auth/ (components, hooks, api, slice)
  features/products/
  components/   (shared UI: Button, Modal)
  hooks/        (shared custom hooks)
  pages/ or routes/
  services/     (API clients)
  utils/ context/ assets/
```
- Keep components small, colocate related files, avoid deep nesting.

### 119. What are best practices in React?
- Small, focused, reusable components; meaningful names.
- Keep state minimal and local; derive instead of duplicate.
- Never mutate state; use stable keys.
- Clean up effects; avoid unnecessary effects.
- Use TypeScript/PropTypes, ESLint with hooks rules, Prettier.
- Lazy-load heavy parts; profile before optimizing.
- Handle loading/error/empty states; add accessibility (labels, semantic tags, keyboard support).

### 120. How do you make React apps accessible?
- Use semantic HTML (`button`, `nav`, `main`) instead of clickable `div`s.
- Labels for inputs (`htmlFor`), `alt` on images, ARIA only when needed.
- Manage focus (modals, route changes) with refs.
- Keyboard support and sufficient contrast; test with `eslint-plugin-jsx-a11y` and screen readers.

### 121. How does React work with SEO?
- CSR apps send mostly empty HTML, which is weaker for crawlers and social previews.
- Solutions: SSR/SSG with **Next.js**/Remix, prerendering, `react-helmet-async` (or React 19 metadata) for titles/meta tags, structured data.

### 122. What are React DevTools used for?
- Inspect the component tree, props, state, and hooks.
- Profile renders and see why a component rendered.
- Edit props/state live for debugging.

---

## 9. Quick "Difference Between" Round

### 123. Real DOM vs Virtual DOM
- Real DOM is the browser's tree and expensive to update. Virtual DOM is a JS copy used to compute minimal updates.

### 124. Props vs State
- Read-only input from the parent vs mutable data owned by the component.

### 125. Functional vs Class components
- Hooks and simple functions vs `this`, lifecycle methods, and `render()`.

### 126. Controlled vs Uncontrolled
- Value in React state vs value in the DOM read via ref.

### 127. `useEffect` vs `useLayoutEffect`
- After paint (async) vs before paint (sync, blocking).

### 128. `useMemo` vs `useCallback`
- Caches a value vs caches a function.

### 129. `useState` vs `useReducer`
- Simple independent state vs complex or related state with action-based updates.

### 130. `useState` vs `useRef`
- Triggers re-render on change vs does not.

### 131. Context API vs Redux
- Built-in transport for values (all consumers re-render) vs full store with middleware, DevTools, selectors.

### 132. `React.memo` vs `useMemo`
- Memoizes a component's render output based on props vs memoizes a computed value inside a component.

### 133. `Link` vs `<a>` vs `NavLink`
- SPA navigation vs full reload vs SPA navigation with active styling.

### 134. CSR vs SSR vs SSG
- Render in browser vs render on each request on server vs render at build time.

### 135. Element vs Component
- Plain object describing UI vs function/class that produces elements.

### 136. HOC vs Custom Hook
- Component wrapper that adds props/behavior vs function that reuses stateful logic.

### 137. `useEffect` with `[]` vs no array vs `[dep]`
- Run once on mount vs after every render vs on mount and when `dep` changes.

### 138. Fragment vs `div`
- No extra DOM node vs adds a real wrapper element.

### 139. Keys: index vs unique ID
- Index breaks identity on reorder/insert/delete; stable IDs keep state attached to the right item.

### 140. `createRoot` vs `ReactDOM.render`
- React 18+ API enabling concurrent features vs legacy API.
