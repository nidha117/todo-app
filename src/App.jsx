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

  const [search, setSearch] = useState("");

  // Save todos to LocalStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add Todo
  const handleAdd = () => {
    if (task.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: task.trim(),
      completed: false,
    };

    setTodos((prevTodos) => [newTodo, ...prevTodos]);
    setTask("");
  };

  // Enter Key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  // Delete Todo
  const handleDelete = (id) => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  };

  // Complete / Uncomplete Todo
  const handleComplete = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Clear Completed Todos
  const handleClearCompleted = () => {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => !todo.completed)
    );
  };

  // Clear All Todos
  const handleClearAll = () => {
    setTodos([]);
  };

  // Edit Todo
  const handleEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  // Save Edited Todo
  const handleSave = (id) => {
    if (editText.trim() === "") return;

    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, text: editText.trim() }
          : todo
      )
    );

    setEditId(null);
    setEditText("");
  };

  // Filter Todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active" && todo.completed) {
      return false;
    }

    if (filter === "completed" && !todo.completed) {
      return false;
    }

    return todo.text
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  // Task Counts
  const remainingTodos = todos.filter(
    (todo) => !todo.completed
  ).length;

  const completedTodos = todos.filter(
    (todo) => todo.completed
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
          onKeyDown={handleKeyDown}
        />

        <button onClick={handleAdd}>Add</button>
      </div>

      {/* Search */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Filter Buttons */}
      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>
          All
        </button>

        <button onClick={() => setFilter("active")}>
          Active
        </button>

        <button onClick={() => setFilter("completed")}>
          Completed
        </button>

        <button onClick={handleClearCompleted}>
          Clear Completed
        </button>

        <button onClick={handleClearAll}>
          Clear All
        </button>
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <p className="empty-state">
            No tasks found.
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
                  onChange={(e) =>
                    setEditText(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSave(todo.id);
                    }
                  }}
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
        {todos.length} tasks | {remainingTodos} remaining |{" "}
        {completedTodos} completed
      </p>
    </div>
  );
}

export default App;