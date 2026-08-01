import React from "react";
import { Navigate } from "react-router-dom";

// Wraps a page component and redirects to /login if no token is stored.
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;
