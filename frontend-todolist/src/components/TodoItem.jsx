import API from "../api";

export default function TodoItem({ todo, onUpdate, onDelete }) {
  const toggleComplete = async () => {
    const res = await API.put(`todos/${todo.id}/`, {
      ...todo,
      completed: !todo.completed,
    });
    onUpdate(res.data);
  };

  const handleDelete = async () => {
    await API.delete(`todos/${todo.id}/`);
    onDelete(todo.id);
  };

  return (
    <li className="todo-item">
      <span
        style={{ textDecoration: todo.completed ? "line-through" : "none" }}
      >
        {todo.title} — {todo.description}
      </span>
      <button onClick={toggleComplete}>
        {todo.completed ? "Undo" : "Complete"}
      </button>
      <button onClick={handleDelete}>Delete</button>
    </li>
  );
}
