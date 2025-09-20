import { useEffect, useState } from "react";
import API from "../api";
import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";
import LogoutButton from "./LogoutButton"; // ✅ logout button

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState(localStorage.getItem("filter") || "all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  useEffect(() => {
    localStorage.setItem("filter", filter);
  }, [filter]);

  const fetchTodos = async () => {
    try {
      const res = await API.get("todos/");
      setTodos(res.data);
    } catch (err) {
      console.error("Failed to fetch todos:", err);
    }
  };

  const handleAdd = (newTodo) => setTodos([newTodo, ...todos]);
  const handleUpdate = (updated) =>
  setTodos(todos.map((t) => (t.id === updated.id ? updated : t)));
  const handleDelete = (id) => setTodos(todos.filter((t) => t.id !== id));

  const filteredTodos = todos.filter((t) => {
    if (filter === "completed" && !t.completed) return false;
    if (filter === "pending" && t.completed) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      {/* Header with Logout */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2>My Todos</h2>
        <LogoutButton />
      </div>

      {/* Todo Form */}
      <TodoForm onAdd={handleAdd} />

      {/* Filters + Search */}
      <div style={{ margin: "15px 0", display: "flex", gap: "10px" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
        <input
          type="text"
          placeholder="Search todos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, padding: "5px" }}
        />
      </div>

      {/* Todo List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}
