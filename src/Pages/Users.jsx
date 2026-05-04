import React from "react";
import Table from "../components/Table";

const Users = () => {
  return (
    <div style={styles.container}>
      
      {/* Header */}
      <div style={styles.header}>
        <h2 style={styles.title}>👥 Users</h2>
        <p style={styles.subtitle}>Manage all registered users</p>
      </div>

      {/* Card */}
      <div style={styles.card}>
        <Table />
      </div>

    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },

  header: {
    display: "flex",
    flexDirection: "column",
    gap: "5px"
  },

  title: {
    margin: 0,
    fontSize: "22px",
    color: "#0f172a"
  },

  subtitle: {
    margin: 0,
    fontSize: "14px",
    color: "#64748b"
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.08)"
  }
};

export default Users;