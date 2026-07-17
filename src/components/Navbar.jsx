import "../styles/Navbar.css";

function Navbar() {
  return (
    <div className="navbar">

      <div className="navbar-left">
        <h2>Attendance Management System</h2>
      </div>

      <div className="navbar-right">

        <input
          type="text"
          placeholder="Search..."
          className="search-box"
        />

        <button className="notification-btn">
          🔔
        </button>

        <div className="profile">
          Admin
        </div>

      </div>

    </div>
  );
}

export default Navbar;