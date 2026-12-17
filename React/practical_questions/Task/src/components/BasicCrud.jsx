import React, { useEffect, useState } from "react";

// let's create the task creater, Task and Description
const BasicCrud = (e) => {
  const [data, setData] = useState({
    task: "",
    description: "",
    id: "",
  });
  const [tasks, setTasks] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const handleChange = (e) => {
    const { value, name } = e.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };
  const handleAdd = () => {
    console.log("data In Handler: ", data);
    setTasks((prevTasks) => [...prevTasks, { ...data, id: Date.now() }]);
    setData({ task: "", description: "", id: "" });
  };
  const handleEdit = (id) => {
    setData(tasks.find((t) => t.id === id));
    setIsEdit(true);
  };
  const handleDelete = (id) => {
    // setTasks(tasks.filter((t) => t.id !== id));
    // setTasks((prevTasks)=>console.log("prevTask: ",prevTasks));

    // setTasks(tasks.filter((t) => t.id !== id));`
    // functional updater
    setTasks((task)=>task.filter((t)=>t.id!==id))
  };
  const handleUpdate = () => {
    // setTasks(
    //   tasks.map((prevTasks) => (prevTasks.id === data.id ? data : prevTasks)),
    // );
    setTasks((task)=>task.map((t)=>t.id===data.id?data:t))
    
    setData({ task: "", description: "", id: "" });
    setIsEdit(false);
  };
  useEffect(() => console.log("data In useEffect: ", data), [data]);
  useEffect(() => console.log("Tasks In useEffect: ", tasks), [tasks]);
  return (
    <div className="flex w-full justify-center items-center p-10 text-black flex-col gap-10">
      <div className="flex flex-col items-center justify-center gap-4 w-[650px]">
        <h2 className="font-medium text-lg">Add Task and Description </h2>
        <input
          type="text"
          name="task"
          className="border-4 border-blue-500 rounded-md w-full p-1"
          placeholder="Enter the Task"
          value={data.task}
          onChange={(e) => handleChange(e)}
        />
        <input
          type="text"
          name="description"
          className="border-4 border-blue-500 rounded-md w-full p-1"
          placeholder="Enter the Description"
          value={data.description}
          onChange={(e) => handleChange(e)}
        />
        <button
          className="p-2.5 text-lg bg-green-500 text-white font-semibold rounded-lg cursor-pointer "
          onClick={!isEdit ? handleAdd : handleUpdate}
        >
          {isEdit ? "Update" : "Add"}
        </button>
      </div>
      <section className="w-[650px] flex flex-col gap-6">
        {tasks.map((tasklist) => {
          return (
            <div className="rounded-xl bg-gray-200 w-full flex  justify-between p-2" key={tasklist.id}>
              <div>
                <h3 className="text-xl font-semibold">{tasklist.task}</h3>
                <p className="font-medium">{tasklist.description}</p>
              </div>
              <div className="flex gap-4">
                <button
                  className="p-2.5 text-lg bg-gray-100 text-green-600 border-green-400 border-2 font-semibold rounded-lg cursor-pointer "
                  onClick={() => handleEdit(tasklist.id)}
                >
                  Edit
                </button>
                <button
                  className="p-2.5 text-lg bg-gray-100 text-red-600 border-red-400 border-2 font-semibold rounded-lg cursor-pointer "
                  onClick={() => handleDelete(tasklist.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};

export default BasicCrud;







// # **React – Basic CRUD Operations (Task Manager)**

// ## **1. Understanding the state**

// We have two main states:

// ```
// const [data, setData] = useState({
//   task: "",
//   description: "",
//   id: "",
// });

// const [tasks, setTasks] = useState([]);

// const [isEdit, setIsEdit] = useState(false);
// ```

// - `data` → Stores the current form input.
// - `tasks` → Stores the array of task objects.
// - `isEdit` → Determines whether we're adding or editing a task.

// **Example of tasks state:**

// ```
// [
//   { id: 1, task: "Learn React", description: "Hooks" },
//   { id: 2, task: "Learn JS", description: "Closures" }
// ]
// ```

// ## **2. Create – Adding a task**

// ```
// const handleAdd = () => {
//   setTasks((prevTasks) => [
//     ...prevTasks,
//     { ...data, id: Date.now() },
//   ]);

//   setData({ task: "", description: "", id: "" });
// };
// ```

// **Understanding:**

// - `prevTasks` → Receives the latest previous state (array).
// - `...prevTasks` → Copies existing tasks.
// - `{ ...data, id: Date.now() }` → Creates a new task object with a unique ID.
// - `setData()` → Resets the form after adding.

// **Pattern to remember:**

// ```
// setState((prevState) => [...prevState, newItem]);
// ```

// ## **3. Read – Displaying tasks**

// ```
// {tasks.map((tasklist) => (
//   <div key={tasklist.id}>
//     <h3>{tasklist.task}</h3>
//     <p>{tasklist.description}</p>
//   </div>
// ))}
// ```

// **Understanding:**

// - `map()` iterates over the array.
// - Each iteration returns JSX for one task.
// - `key` helps React identify list items when the list changes.

// **Pattern:** Use `map()` to display an array of objects.

// ## **4. Update – Editing a task**

// Updating has two steps.

// **Step 1: Select the task**

// ```
// const handleEdit = (id) => {
//   setData(tasks.find((t) => t.id === id));
//   setIsEdit(true);
// };
// ```

// **Understanding:**

// - `find()` searches for the task with the matching ID.
// - It returns the matching object.
// - `setData()` populates the form with that task's values.
// - `setIsEdit(true)` switches the form into edit mode.

// **Step 2: Update the task**

// ```
// const handleUpdate = () => {
//   setTasks((task) =>
//     task.map((t) => (t.id === data.id ? data : t))
//   );

//   setData({ task: "", description: "", id: "" });
//   setIsEdit(false);
// };
// ```

// **Understanding the important logic:**

// `map()` creates a new array.

// For each object:

// - If `t.id === data.id` → Replace the old object with updated `data`.
// - Otherwise → Keep the existing object.

// Example:

// ```
// // Old array
// [
//   { id: 1, task: "Learn React" },
//   { id: 2, task: "Learn JS" }
// ]

// // Updated data
// { id: 1, task: "Learn Advanced React" }

// // New array
// [
//   { id: 1, task: "Learn Advanced React" },
//   { id: 2, task: "Learn JS" }
// ]
// ```

// **Pattern to remember:**

// ```
// setState((prevState) =>
//   prevState.map((item) =>
//     item.id === updatedItem.id ? updatedItem : item
//   )
// );
// ```

// ## **5. Delete – Removing a task**

// ```
// const handleDelete = (id) => {
//   setTasks((task) => task.filter((t) => t.id !== id));
// };
// ```

// **Understanding:**

// - `task` → Receives the latest previous state (array of objects).
// - `filter()` → Checks every object.
// - `t.id !== id` → Keeps only objects whose IDs don't match.

// Example:

// ```
// // Old array
// [
//   { id: 1, task: "Learn React" },
//   { id: 2, task: "Learn JS" },
//   { id: 3, task: "Practice DSA" }
// ]

// // Delete ID 2

// // New array
// [
//   { id: 1, task: "Learn React" },
//   { id: 3, task: "Practice DSA" }
// ]
// ```

// **Pattern to remember:**

// ```
// setState((prevState) =>
//   prevState.filter((item) => item.id !== id)
// );
// ```

// ## **6. Important React concept – Functional state updater**

// This is one of the most important things we learned.

// Consider:

// ```
// setTasks((prevTasks) => {
//   return updatedTasks;
// });
// ```

// Here:

// 1. React passes the latest previous state to the callback.
// 2. We use that state to calculate the new state.
// 3. We return the updated value.
// 4. React schedules the state update.

// **Two ways of updating state:**

// | Direct update                                   | Functional update                               |
// | ----------------------------------------------- | ----------------------------------------------- |
// | `setTasks(tasks.filter(...))`                   | `setTasks(prev => prev.filter(...))`            |
// | Uses the `tasks` value from the current render. | Uses the previous state supplied by React.      |
// | Can use a stale value in certain situations.    | Safer when new state depends on previous state. |

// **Remember:** Whenever the new state depends on the previous state, prefer the functional updater.

// ## **7. Important array methods used in CRUD**

// | Method     | Purpose                         | Returns             |
// | ---------- | ------------------------------- | ------------------- |
// | `map()`    | Transform/update items          | New array           |
// | `filter()` | Remove items based on condition | New array           |
// | `find()`   | Find one matching item          | Object or undefined |

// ## **8. Quick revision – CRUD patterns**

// **Create – Add an object**

// ```
// setTasks(prev => [...prev, newItem]);
// ```

// **Read – Display objects**

// ```
// tasks.map(item => ...)
// ```

// **Update – Replace matching object**

// ```
// setTasks(prev =>
//   prev.map(item =>
//     item.id === id ? updatedItem : item
//   )
// );
// ```

// **Delete – Remove matching object**

// ```
// setTasks(prev =>
//   prev.filter(item => item.id !== id)
// );
// ```

// **Find – Get one object**

// ```
// const item = tasks.find(item => item.id === id);
// ```

// ## **9. Practice questions**

// Try answering these without looking at the notes.

// **Test your understanding**

// 4/4 answered

// **1. Which method should we use to remove an object from an array based on its ID?**

// map()

// filter()

// find()

// Correct

// filter() returns a new array containing only the objects that pass the condition.

// **2. What does find() return?**

// A new array

// The first matching object or undefined

// A boolean

// Correct

// find() returns the first matching element, not an array.

// **3. Why do we use setTasks(prevTasks => ...)?**

// To directly modify the old array

// To get the latest previous state for calculating the next state

// To avoid rendering

// Correct

// The functional updater receives the pending previous state.

// **4. In the update logic, what happens when IDs don't match?**

// The object is deleted

// The object remains unchanged

// The array becomes empty

// Correct

// The ternary returns the original object when IDs don't match.

// **Your score: 4/4**

// Try again

// **My recommendation:** Keep these CRUD patterns in your JavaScript/React notes. They're reusable not just for tasks, but also for products, users, comments, and any array of objects.