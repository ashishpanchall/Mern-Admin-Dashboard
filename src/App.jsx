import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Pages/Dashboard";
import Users from "./Pages/Users";
import Sidebar from "./components/Sidebar";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <BrowserRouter>
      <div style={{
        display: "flex",
        minHeight: "100vh",
        background: dark ? "#0f172a" : "#f1f5f9",
        color: dark ? "#ffffff" : "#000000",
        fontFamily: "Inter, system-ui, Arial"
      }}>
        
        {/* Sidebar */}
        <Sidebar dark={dark} />

        {/* Main Content */}
        <div style={{ flex: 1, padding: "25px" }}>
          
          {/* Top Bar */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px"
          }}>
            <h2 style={{ margin: 0 }}>Dashboard</h2>

            <button
              onClick={() => setDark(!dark)}
              style={{
                padding: "8px 15px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                background: "#6366f1",
                color: "#fff"
              }}
            >
              {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
            </button>
          </div>

          {/* Pages */}
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users" element={<Users />} />
          </Routes>

        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;