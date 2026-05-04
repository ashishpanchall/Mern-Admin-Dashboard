import React from "react";
import Chart from "../components/Chart";

const Dashboard = () => {
  return (
    <div>

      <div style={styles.card}>
        <h3>📊 Sales Overview</h3>
        <Chart />
      </div>

    </div>
  );
};

const styles = {
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  }
};

export default Dashboard;