const { fail } = require("../utils/http");

function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  res.status(status).json(fail(err.message || "Internal Server Error", err.details));
}

module.exports = { errorHandler };
