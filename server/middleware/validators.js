const { body, validationResult } = require("express-validator");

// Runs after the validation rules below and collects any errors into
// a single, consistent JSON error response.
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};

// ----- Auth validation rules -----
const registerValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters"),
  body("email").trim().isEmail().withMessage("A valid email is required").normalizeEmail(),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  handleValidationErrors,
];

const loginValidation = [
  body("email").trim().isEmail().withMessage("A valid email is required").normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
  handleValidationErrors,
];

// ----- Customer (CRM) validation rules -----
const customerValidation = [
  body("name").trim().notEmpty().withMessage("Customer name is required"),
  body("email").trim().isEmail().withMessage("A valid email is required").normalizeEmail(),
  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required")
    .isLength({ min: 7 })
    .withMessage("Phone number seems too short"),
  body("status")
    .optional()
    .isIn(["lead", "active", "inactive"])
    .withMessage("Status must be lead, active or inactive"),
  handleValidationErrors,
];

module.exports = {
  registerValidation,
  loginValidation,
  customerValidation,
};
