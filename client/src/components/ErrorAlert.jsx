import React from "react";

// Simple, no-frills error banner used across forms and pages
const ErrorAlert = ({ message }) => {
  if (!message) return null;
  return (
    <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2 rounded mb-4">
      {message}
    </div>
  );
};

export default ErrorAlert;
