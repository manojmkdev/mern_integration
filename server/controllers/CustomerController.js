const Customer = require("../models/CustomerModel");
const asyncHandler = require("../middleware/asyncHandler");

// @route   POST /api/customers
// @access  Private
const createCustomer = asyncHandler(async (req, res) => {
  const { name, email, phone, company, status, notes } = req.body;

  const customer = await Customer.create({
    name,
    email,
    phone,
    company,
    status,
    notes,
    createdBy: req.user.id,
  });

  res.status(201).json({
    success: true,
    message: "Customer created successfully",
    data: customer,
  });
});

// @route   GET /api/customers
// @access  Private
// Fetches all customers created by the logged-in user
const getCustomers = asyncHandler(async (req, res) => {
  const customers = await Customer.find({ createdBy: req.user.id }).sort({
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    count: customers.length,
    data: customers,
  });
});

// @route   GET /api/customers/:id
// @access  Private
const getCustomerById = asyncHandler(async (req, res) => {
  const customer = await Customer.findOne({
    _id: req.params.id,
    createdBy: req.user.id,
  });

  if (!customer) {
    res.status(404);
    throw new Error("Customer not found");
  }

  res.status(200).json({
    success: true,
    data: customer,
  });
});

// @route   PUT /api/customers/:id
// @access  Private
const updateCustomer = asyncHandler(async (req, res) => {
  let customer = await Customer.findOne({
    _id: req.params.id,
    createdBy: req.user.id,
  });

  if (!customer) {
    res.status(404);
    throw new Error("Customer not found");
  }

  const { name, email, phone, company, status, notes } = req.body;

  customer.name = name ?? customer.name;
  customer.email = email ?? customer.email;
  customer.phone = phone ?? customer.phone;
  customer.company = company ?? customer.company;
  customer.status = status ?? customer.status;
  customer.notes = notes ?? customer.notes;

  const updatedCustomer = await customer.save();

  res.status(200).json({
    success: true,
    message: "Customer updated successfully",
    data: updatedCustomer,
  });
});

// @route   DELETE /api/customers/:id
// @access  Private
const deleteCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.findOne({
    _id: req.params.id,
    createdBy: req.user.id,
  });

  if (!customer) {
    res.status(404);
    throw new Error("Customer not found");
  }

  await customer.deleteOne();

  res.status(200).json({
    success: true,
    message: "Customer deleted successfully",
  });
});

module.exports = {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
};
