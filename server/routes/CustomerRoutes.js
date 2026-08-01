const express = require("express");
const router = express.Router();

const {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
} = require("../controllers/CustomerController");
const { customerValidation } = require("../middleware/validators");
const { protect } = require("../middleware/Auth");

// All customer routes require a logged-in user
router.use(protect);

router.route("/")
  .get(getCustomers)
  .post(customerValidation, createCustomer);

router.route("/:id")
  .get(getCustomerById)
  .put(customerValidation, updateCustomer)
  .delete(deleteCustomer);

module.exports = router;
