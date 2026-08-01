// Wraps async controller functions so any thrown/rejected error is
// automatically forwarded to the centralized error handler via next(error),
// instead of needing a try/catch block in every single controller.
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
