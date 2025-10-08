import { useState } from "react";

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    const newItem = { id: Date.now(), text: newTask, done: false };
    setTasks([...tasks, newItem]);
    setNewTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleDone = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const startEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const saveEdit = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: editText } : task
      )
    );
    setEditId(null);
    setEditText("");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-gray-100 rounded-xl shadow-md">
      <h1 className="text-2xl font-bold text-center mb-4">📝 ToDo List</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Введите задачу..."
          className="flex-grow border rounded-lg px-2 py-1"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 py-1 rounded-lg hover:bg-blue-600"
        >
          Добавить
        </button>
      </div>

      <ul>
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between items-center mb-2 bg-white p-2 rounded-lg"
          >
            <div
              className={`flex-1 ${
                task.done ? "line-through text-gray-500" : ""
              }`}
            >
              {editId === task.id ? (
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="border px-1 rounded w-full"
                />
              ) : (
                <span
                  onClick={() => toggleDone(task.id)}
                  className="cursor-pointer"
                >
                  {task.text}
                </span>
              )}
            </div>

            <div className="flex gap-2 ml-2">
              {editId === task.id ? (
                <button
                  onClick={() => saveEdit(task.id)}
                  className="text-green-500"
                >
                  💾
                </button>
              ) : (
                <button
                  onClick={() => startEdit(task.id, task.text)}
                  className="text-yellow-500"
                >
                  ✏️
                </button>
              )}
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-500"
              >
                🗑
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
