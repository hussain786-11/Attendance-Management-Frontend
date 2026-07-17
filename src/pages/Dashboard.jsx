import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";

function Dashboard() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1, padding: "20px" }}>
        <Navbar />

        <h1 style={{ marginTop: "30px" }}>Dashboard</h1>

        <p>Welcome to Attendance Management System</p>

        <div className="cards-container">
          <DashboardCard title="Total Students" value="250" />
          <DashboardCard title="Total Faculty" value="20" />
          <DashboardCard title="Present Today" value="220" />
          <DashboardCard title="Absent Today" value="30" />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;