import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <Link to="/" className="text-lg font-semibold text-gray-800">
        CRM App
      </Link>

      <div className="flex items-center gap-4">
        {token ? (
          <>
            <span className="text-sm text-gray-600">
              {user ? `Hi, ${user.name}` : ""}
            </span>
            <Link
              to="/customers"
              className="text-sm text-gray-700 hover:text-gray-900"
            >
              Customers
            </Link>
            <button
              onClick={handleLogout}
              className="text-sm bg-gray-800 text-white px-3 py-1.5 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm text-gray-700 hover:text-gray-900">
              Login
            </Link>
            <Link
              to="/register"
              className="text-sm bg-gray-800 text-white px-3 py-1.5 rounded"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
