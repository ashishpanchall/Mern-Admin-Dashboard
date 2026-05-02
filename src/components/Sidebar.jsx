import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {

  return (

    <div style={{ width: "150px", height: "100vh", background: "#222", color: "#fff", padding: "20px" }}>
      <h2>Admin</h2>
      <Link to="/" style={{ color: "#fff", display: "block" }}>Dashboard</Link>
      <Link to="/users" style={{ color: "#fff", display: "block" }}>Users</Link>
    </div>
  );
};

export default Sidebar;