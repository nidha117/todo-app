import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const [filter, setFilter] = useState("all");

  // Save todos to LocalStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add Todo
  const handleAdd = () => {
    if (task.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setTask("");
  };

  // Delete Todo
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Complete / Uncomplete Todo
  const handleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Edit Todo
  const handleEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  // Save Edited Todo
  const handleSave = (id) => {
    if (editText.trim() === "") return;

    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, text: editText }
          : todo
      )
    );

    setEditId(null);
    setEditText("");
  };

  // Filter Todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") {
      return !todo.completed;
    }

    if (filter === "completed") {
      return todo.completed;
    }

    return true;
  });

  // Remaining Todos
  const remainingTodos = todos.filter(
    (todo) => !todo.completed
  ).length;

  return (
    <div className="todo-app">
      <h1>Todo App</h1>

      {/* Add Todo */}
      <div className="input-section">
        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={handleAdd}>Add</button>
      </div>

      {/* Filter Buttons */}
      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>All</button>

        <button onClick={() => setFilter("active")}>
          Active
        </button>

        <button onClick={() => setFilter("completed")}>
          Completed
        </button>
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <p className="empty-state">
            No tasks yet. Add a task to get started!
          </p>
        ) : (
          filteredTodos.map((todo) => (
            <div className="todo-item" key={todo.id}>
              {/* Checkbox */}
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleComplete(todo.id)}
              />

              {/* Todo Text / Edit Input */}
              {editId === todo.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
              ) : (
                <span
                  style={{
                    textDecoration: todo.completed
                      ? "line-through"
                      : "none",
                  }}
                >
                  {todo.text}
                </span>
              )}

              {/* Edit / Save */}
              {editId === todo.id ? (
                <button onClick={() => handleSave(todo.id)}>
                  Save
                </button>
              ) : (
                <button onClick={() => handleEdit(todo)}>
                  Edit
                </button>
              )}

              {/* Delete */}
              <button onClick={() => handleDelete(todo.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      {/* Task Count */}
      <p>
        {todos.length} tasks | {remainingTodos} remaining
      </p>
    </div>
  );
}

export default App;