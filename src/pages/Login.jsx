import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const adminEmail = "faryalfatima@gmail.com";
  const adminPassword = "Faryal123";


  const handleLogin = (e) => {
    e.preventDefault();

    if (email === adminEmail && password === adminPassword) {
      localStorage.setItem("isAdminAuthenticated", "true");
      navigate("/admin-dashboard");
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", background: "#f0f2f5" }}
    >
      <div
        className="p-4 bg-white shadow-lg rounded"
        style={{ width: "380px" }}
      >
        <h2 className="text-center mb-4 fw-bold bg-success text-white p-3 rounded">
          Admin Login
        </h2>

        <form onSubmit={handleLogin}>

         
          {/* EMAIL FIELD */}
          <div className="mb-3">
            <label htmlFor="adminEmail" className="fw-semibold">
              Email:
            </label>
            <input
              type="email"
              id="adminEmail"
              className="form-control border-success"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter admin email"
            />
          </div>

          {/* PASSWORD FIELD */}
          <div className="mb-3">
            <label htmlFor="adminPassword" className="fw-semibold">
              Password:
            </label>
            <input
              type="password"
              id="adminPassword"
              className="form-control border-success"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
            />
          </div>

          <button className="btn btn-success w-100 mt-2" type="submit">
            Login
          </button>

        </form>
      </div>
    </div>
  );
}
