// src/components/Navbar.jsx
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import logo from "../assets/logo.jpg"; 

export default function Navbar() {
  const adminName = localStorage.getItem("adminName") || "Admin";

  const handleLogout = () => {
    // remove auth flags (adjust keys if you used different names)
    localStorage.removeItem("isAdminAuthenticated");
    localStorage.removeItem("adminName");
    // redirect to login (adjust path if your login route differs)
    window.location.href = "/";
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow-sm">
      <div className="container-fluid">
        {/* Logo + Brand */}
        <a className="navbar-brand d-flex align-items-center fw-bold" href="/admin-dashboard">
          <img
            src={logo}
            alt="Logo"
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              objectFit: "cover",
              marginRight: 10,
            }}
          />
     
        </a>
           
        {/* Right side: welcome text + logout button */}
        <div className="d-flex align-items-center ms-auto">
          

          <button
            type="button"
            className="btn btn-outline-light btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
