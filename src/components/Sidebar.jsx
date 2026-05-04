import React from "react";
import { Link } from "react-router-dom";

const Sidebar = ({ dark }) => {

  return (
    <div style={{
      width: "220px",
      height: "100vh",
      background: dark ? "#f1f5f9" : "#0f172a",   // ✅ inverted
      color: dark ? "#0f172a" : "#ffffff",       // ✅ inverted text
      padding: "20px",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      borderRight: dark ? "1px solid #e2e8f0" : "none"
    }}>

      <h2 style={{ marginBottom: "20px" }}>⚡ Admin Panel</h2>

      <Link to="/" style={getLinkStyle(dark)}>📊 Dashboard</Link>
      <Link to="/users" style={getLinkStyle(dark)}>👥 Users</Link>

    </div>
  );
};

// 🔥 dynamic link style
const getLinkStyle = (dark) => ({
  color: dark ? "#0f172a" : "#e2e8f0",
  textDecoration: "none",
  padding: "10px",
  borderRadius: "8px",
  transition: "0.2s",
  background: "transparent"
});

export default Sidebar;