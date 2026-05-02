import React from "react";

const users = [
  { id: 1, name: "Ashish", email: "ashish@gmail.com" },
  { id: 2, name: "Rahul", email: "rahul@gmail.com" }
];

const Table = () => {
  return (
    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.name}</td>
            <td>{u.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;