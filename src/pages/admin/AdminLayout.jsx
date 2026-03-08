import { Link, useNavigate } from "react-router-dom";

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <aside
        style={{
          width: 240,
          background: "#163E73",
          color: "#fff",
          padding: 20,
        }}
      >
        <h2 style={{ marginBottom: 30 }}>Admin Panel</h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          <Link style={linkStyle} to="/admin/dashboard">
            Dashboard
          </Link>

          <Link style={linkStyle} to="/admin/admissions">
            Admissions
          </Link>

          <Link style={linkStyle} to="/admin/testimonials">
            Testimonials
          </Link>

          <button
            onClick={logout}
            style={{
              marginTop: 30,
              padding: 10,
              background: "#fff",
              color: "#163E73",
              border: "none",
              cursor: "pointer",
              borderRadius: 4,
            }}
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, background: "#f5f5f5" }}>
        {children}
      </main>
    </div>
  );
};

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontSize: 16,
};

export default AdminLayout;