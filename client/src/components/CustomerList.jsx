import React from "react";

const statusColors = {
  lead: "bg-yellow-100 text-yellow-800",
  active: "bg-green-100 text-green-800",
  inactive: "bg-gray-200 text-gray-700",
};

const CustomerList = ({ customers, onEdit, onDelete }) => {
  if (!customers || customers.length === 0) {
    return (
      <p className="text-sm text-gray-500 text-center py-8">
        No customers yet. Add your first customer above.
      </p>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
          <tr>
            <th className="px-4 py-2">Name</th>
            <th className="px-4 py-2">Email</th>
            <th className="px-4 py-2">Phone</th>
            <th className="px-4 py-2">Company</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer._id} className="border-b border-gray-100">
              <td className="px-4 py-2">{customer.name}</td>
              <td className="px-4 py-2">{customer.email}</td>
              <td className="px-4 py-2">{customer.phone}</td>
              <td className="px-4 py-2">{customer.company || "-"}</td>
              <td className="px-4 py-2">
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    statusColors[customer.status] || "bg-gray-100 text-gray-700"
                  }`}
                >
                  {customer.status}
                </span>
              </td>
              <td className="px-4 py-2">
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(customer)}
                    className="text-xs px-2 py-1 border border-gray-300 rounded text-gray-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(customer._id)}
                    className="text-xs px-2 py-1 border border-red-300 rounded text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerList;
