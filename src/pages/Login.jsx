import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Login.css";
function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please fill all fields.");
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="login-container">

      <div className="login-left">
        <h1>Attendance Management System</h1>

        <p className="welcome">Welcome Back!</p>

        <p className="description">
          Manage student attendance efficiently with a secure and modern system.
        </p>
      </div>

      <div className="login-right">

        <div className="login-box">

          <h2>Admin Login</h2>

          <div className="input-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>

            <div className="password-box">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <span
                className="show-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </span>

            </div>
          </div>

          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>
          <p className="register-link">
  Don't have an account? <Link to="/register">Register</Link>
</p>
        </div>

      </div>

    </div>
  );
}

export default Login;