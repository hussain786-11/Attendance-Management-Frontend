import "../styles/Sidebar.css";
import { Link } from "react-router-dom";
function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">AMS</h2>

      <ul className="menu">
  <li><Link to="/dashboard">Dashboard</Link></li>
  <li><Link to="/students">Students</Link></li>
  <li>Faculty</li>
  <li>Attendance</li>
  <li>Reports</li>
  <li>Settings</li>
  <li>Logout</li>
</ul>
    </div>
  );
}

export default Sidebar;