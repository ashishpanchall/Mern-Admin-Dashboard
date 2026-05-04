import React from "react";

const users = [
  { id: 1, name: "Ashish", email: "ashish@gmail.com" },
  { id: 2, name: "Rahul", email: "rahul@gmail.com" }
];

const Table = () => {
  return (
    <div style={styles.wrapper}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Email</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id} style={styles.tr}>
              <td style={styles.td}>{u.id}</td>
              <td style={styles.td}>{u.name}</td>
              <td style={styles.td}>{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  wrapper: {
    width: "100%",
    overflowX: "auto"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px"
  },

  th: {
    textAlign: "left",
    padding: "12px",
    background: "#f1f5f9",
    fontWeight: "600",
    borderBottom: "2px solid #e2e8f0"
  },

  td: {
    padding: "12px",
    borderBottom: "1px solid #e2e8f0"
  },

  tr: {
    transition: "0.2s"
  }
};

export default Table;