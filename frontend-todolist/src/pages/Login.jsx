import { useState } from "react";
import API from "../api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors
    try {
      const res = await API.post("login/", { username, password });

      // ✅ Save both access and refresh tokens
      localStorage.setItem("token", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);

      // Redirect to TodoList page
      window.location.href = "/todos";
    } catch (err) {
      console.error("Login failed:", err);
      setError("Invalid username or password");
    }
  };

  return (
    <form
      onSubmit={handleLogin}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxWidth: "300px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #dcdde1",
        borderRadius: "8px",
        backgroundColor: "#f5f6fa",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#273c75" }}>Login</h2>
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
        style={{ padding: "8px", borderRadius: "6px", border: "1px solid #dcdde1" }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        style={{ padding: "8px", borderRadius: "6px", border: "1px solid #dcdde1" }}
      />
      <button
        type="submit"
        style={{
          padding: "10px",
          backgroundColor: "#273c75",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Login
      </button>
    </form>
  );
}
