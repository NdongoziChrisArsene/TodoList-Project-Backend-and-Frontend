import API from "../api";

export default function LogoutButton() {
  const handleLogout = async () => {
    try {
      const refresh = localStorage.getItem("refresh");
      if (refresh) {
        await API.post("logout/", { refresh });
      }
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("refresh");
      window.location.href = "/login";
    }
  };

  return (
    <button onClick={handleLogout} style={{ margin: "10px", padding: "8px 16px", background: "#e84118", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}>
      Logout
    </button>
  );
}
