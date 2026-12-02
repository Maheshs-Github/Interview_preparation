### **Event-Driven Model in JavaScript**

JavaScript follows an **event-driven model**, meaning code executes in response to events or actions.

For example:

- User clicks a button → `click` event.
- User types something → `input` event.
- Page finishes loading → `load` event.

**Example:**

```
button.addEventListener("click", () => {
    console.log("Button clicked!");
});
```

Here:

1. JavaScript waits for the click event.
2. When the user clicks the button, the event occurs.
3. The callback function executes.

**In simple words:**

Instead of executing everything immediately, JavaScript can wait for events and execute the associated functions when those events occur.

**Interview answer:** JavaScript uses an event-driven model where the execution of certain functions is triggered by events such as clicks, typing, or page loading.






### What is it  Supports multiple styles: object-oriented (prototype-based), functional, and event-driven? 


It means JavaScript supports different ways of writing and organizing code.

Let's understand all three with simple examples.

### **1. Object-Oriented Programming (Prototype-based)**

Organizes code around **objects**, which contain properties and methods.

```
const user = {
  name: "Mahesh",
  greet() {
    console.log("Hello " + this.name);
  }
};

user.greet(); // Hello Mahesh
```

Here, `user` is an object containing data (`name`) and behaviour (`greet`).

JavaScript uses prototypes to support inheritance between objects.

### **2. Functional Programming**

Organizes code around **functions**. Functions take input, perform operations and return output.

```
function add(a, b) {
  return a + b;
}

console.log(add(10, 20)); // 30
```

Here, we pass values to a function and get a result.

### **3. Event-Driven Programming**

Code executes in response to **events or user actions**.

```
button.addEventListener("click", () => {
  console.log("Button clicked!");
});
```

Here, the function executes when the user clicks the button.

### **Quick revision**

| Style           | Simple meaning                 | Example      |
| --------------- | ------------------------------ | ------------ |
| Object-oriented | Organize code using objects    | User object  |
| Functional      | Organize code using functions  | Add function |
| Event-driven    | Execute code when events occur | Button click |

**Interview answer:** JavaScript supports multiple programming paradigms, including prototype-based object-oriented programming, functional programming using functions, and event-driven programming using event listeners.



No problem! Let's understand **prototype-based OOP** simply.

### **First, what is a prototype?**

In JavaScript, every object can inherit properties and methods from another object through something called a **prototype**.

Think of it like this:

Suppose we have a parent object that has a method. Other objects can use that method without creating their own copy.

### **Example**

```
const person = {
  greet() {
    console.log("Hello!");
  }
};

const user = Object.create(person);

user.name = "Mahesh";

user.greet(); // Hello!
```

What's happening?

1. `person` contains the `greet()` method.
2. `user` is created using `Object.create(person)`.
3. `user` doesn't have its own `greet()` method.
4. But `user` can still access `greet()` through its prototype (`person`).

**How inheritance works**

**person object**

`greet()`

Prototype relationship

**user object**

`name: "Mahesh"`

Can access `greet()` from person

### **Short interview note**

**Prototype-based OOP:** JavaScript allows objects to inherit properties and methods from other objects through prototypes.

**Remember:** Objects can reuse properties and methods from other objects without creating them again.



You're close! Let's refine your understanding.

### **1. JavaScript – Prototype**

In JavaScript, objects can access methods and properties from their prototype.

For example:

```
const arr = [1, 2, 3];

arr.push(4);  // Available through Array.prototype
arr.map(x => x * 2); // Also through Array.prototype
```

Similarly, user-defined objects can inherit methods from other objects:

```
const person = {
  greet() {
    console.log("Hello!");
  }
};

const user = Object.create(person);

user.greet(); // Hello!
```

Here, `user` accesses `greet()` through its prototype.

### **2. Java – Class-based inheritance**

Java uses classes to define inheritance.

```
class Person {
    void greet() {
        System.out.println("Hello!");
    }
}

class User extends Person {
}
```

- Predefined classes: Java provides methods through existing classes and inheritance.
- User-defined classes: To inherit methods from another class, you use `extends`.

### **Important distinction**

Your understanding is mostly correct, but remember:

- JavaScript → Objects can inherit directly from other objects through prototypes.
- Java → Classes inherit from other classes using `extends`.

**One-line interview note:**

Prototype-based inheritance allows JavaScript objects to reuse properties and methods from other objects without requiring class-based inheritance.








## Q. Is JavaScript interpreted or compiled?

JavaScript is traditionally called an **interpreted language**, but modern JavaScript engines use both interpretation and **JIT (Just-In-Time) compilation**.

### How JavaScript executes code

1. **Parsing:** The engine reads and parses the JavaScript code.
2. **Memory Creation Phase:** Allocates memory for variables and functions (hoisting).
3. **Code Execution Phase:** Executes statements in order, generally line by line.
4. **Hot Code Detection:** Identifies frequently executed code.
5. **JIT Compilation:** Frequently executed code may be compiled into optimized machine code.
6. **Reuse:** Optimized machine code can be reused for subsequent executions.

### Example

```javascript
function add(a, b) {
    return a + b;
}

add(10, 20);
add(30, 40);
add(50, 60);
```

If `add()` is called frequently, the engine may identify it as hot code and optimize it using JIT compilation.

### Important Points

- JavaScript is traditionally known as an interpreted language.
- Modern engines use both interpretation and compilation.
- Frequently executed code is called **hot code**.
- JIT compilation improves performance by optimizing frequently executed code.
- JavaScript still executes statements in order; JIT makes execution faster.

**Example:** V8 engine (Chrome and Node.js) uses Ignition (interpreter) and TurboFan (optimizing compiler).










## Q. Is a variable declared inside a child function accessible in the parent function?

**No.** Even though `var` is function-scoped, its scope is limited to the function where it is declared.

### Example

```javascript
function parent() {
    function child() {
        var a = 10;
    }

    console.log(a); // ReferenceError
}

parent();
```

### Remember
- Parent variables → Accessible inside child functions.
- Child variables → Not accessible inside parent functions.
- `var` → Function-scoped, not parent-scoped.




## Q. Why can callbacks access state and props in React?

Because of **Lexical Scope**.

Lexical scope allows an inner function to access variables declared in its outer (parent) function.

### 1. JavaScript Example

```javascript
function parent() {
    let name = "Mahesh";

    function child() {
        console.log(name); // Mahesh
    }

    child();
}

parent();
```

Here:
- `name` is declared inside `parent()`.
- `child()` is an inner function.
- `child()` can access `name` because of lexical scope.

### 2. React Example

```jsx
function Counter() {
    const [count, setCount] = useState(0);

    const handleClick = () => {
        console.log(count);
        setCount(count + 1);
    };

    return <button onClick={handleClick}>Increment</button>;
}
```

Here:
- `count` and `setCount` are declared inside `Counter`.
- `handleClick` is an inner function.
- Due to lexical scope, `handleClick` can access `count` and `setCount`.

### Remember
- Child functions can access variables from their parent scope.
- Parent functions cannot access variables declared inside child functions.
- React callbacks can access state, props and other variables from their surrounding component scope.

**Note:** Lexical scope provides access to variables; React manages state updates and re-rendering.






## Q. What is Closure in JavaScript?

A **Closure** is when an inner function retains access to variables from its outer function, even after the outer function has finished executing.

### 1. Lexical Scope

Lexical scope means an inner (child) function can access variables declared in its outer (parent) function.

```javascript
function parent() {
    let name = "Mahesh";

    function child() {
        console.log(name); // Mahesh
    }

    child();
}

parent();
```

Here, `child()` accesses `name` because of lexical scope.

### 2. Closure

Closure happens when an inner function retains access to its outer function's variables even after the outer function has finished executing.

```javascript
function parent() {
    let count = 0;

    function child() {
        count++;
        console.log(count);
    }

    return child;
}

const result = parent();

result(); // 1
result(); // 2
result(); // 3
```

**Execution:**
1. `parent()` executes and creates `count = 0`.
2. `parent()` returns the `child` function.
3. `parent()` finishes executing.
4. `child` still remembers and accesses `count`.
5. Each call updates the same `count` variable.

### Difference

| Lexical Scope | Closure |
|---|---|
| Child can access parent variables. | Child retains access even after parent finishes. |
| Based on where functions are defined. | Retains access to the outer lexical environment. |

### Remember

- **Lexical Scope:** Determines which variables an inner function can access.
- **Closure:** Allows the inner function to retain access to those variables after the outer function finishes executing.

**Key point:** Closure retains access to the variable itself, not just a copy of its value.