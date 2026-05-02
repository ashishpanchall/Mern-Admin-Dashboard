import React, { useState } from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Dashboard from "./Pages/Dashboard"
import Users from "./Pages/Users"
import Sidebar from "./components/Sidebar"

function App() {
  const [dark, setDark] = useState(false);

  return (
    <BrowserRouter>
      <div style={{  display: "flex",  minHeight: "100vh",  backgroundColor: dark ? "#121212" : "#f5f5f5",color: dark ? "#fff" : "#000" }}>
        
        <Sidebar dark={dark} />

         <div style={{ flex: 1, padding: "20px" }}>
          
          <button onClick={() => setDark(!dark)} style={{  padding: "8px 15px",  marginBottom: "20px",cursor: "pointer", borderRadius: "8px" }}>
            {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>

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