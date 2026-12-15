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
  };
  const handleEdit = (id) => {
    setData(tasks.find((t) => t.id === id));
    setIsEdit(true);
    console.log("ans: ", ans);
  };
  const handleDelete = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };
  const handleUpdate = () => {
    console.log("Data: ", data);
    setTasks(
      tasks.map((prevTasks) => (prevTasks.id === data.id ? data : prevTasks)),
    );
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
            <div className="rounded-xl bg-gray-200 w-full flex  justify-between p-2">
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
