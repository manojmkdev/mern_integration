import React, { useEffect, useState } from "react";
import api from "../api/axios";
import CustomerForm from "../components/CustomerForm";
import CustomerList from "../components/CustomerList";
import ErrorAlert from "../components/ErrorAlert";

const Userdata = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const fetchCustomers = async () => {
    setLoading(true);
    setPageError("");
    try {
      const res = await api.get("/customers");
      setCustomers(res.data.data);
    } catch (err) {
      setPageError(
        err.response?.data?.message || "Failed to load customers. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleAddOrUpdate = async (formData) => {
    setSubmitting(true);
    setFormError("");
    try {
      if (editingCustomer) {
        await api.put(`/customers/${editingCustomer._id}`, formData);
      } else {
        await api.post("/customers", formData);
      }
      setEditingCustomer(null);
      await fetchCustomers();
    } catch (err) {
      setFormError(
        err.response?.data?.message || "Could not save customer. Please check your input."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this customer?");
    if (!confirmed) return;

    try {
      await api.delete(`/customers/${id}`);
      await fetchCustomers();
    } catch (err) {
      setPageError(err.response?.data?.message || "Could not delete customer.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-8 px-4">
      <h1 className="text-xl font-semibold text-gray-800 mb-4">Customer Data</h1>

      <ErrorAlert message={pageError} />

      <CustomerForm
        initialData={editingCustomer}
        onSubmit={handleAddOrUpdate}
        onCancel={() => {
          setEditingCustomer(null);
          setFormError("");
        }}
        submitting={submitting}
        formError={formError}
      />

      {loading ? (
        <p className="text-sm text-gray-500 text-center py-8">Loading customers...</p>
      ) : (
        <CustomerList
          customers={customers}
          onEdit={(customer) => {
            setEditingCustomer(customer);
            setFormError("");
          }}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default Userdata;
