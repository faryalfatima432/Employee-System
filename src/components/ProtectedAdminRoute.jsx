import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedAdminRoute({ children }) {
  const isAdmin = localStorage.getItem("isAdminAuthenticated") === "true";

  return isAdmin ? children : <Navigate to="/login" />;
}

export default ProtectedAdminRoute;
