function errorHandler(err, req, res, next) {
  if (err.code === "P2002") {
    return res.status(409).json({
      success: false,
      message: "An account with this email already exists",
      data: null
    });
  }

  if (process.env.NODE_ENV !== "test") {
    console.error(err);
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
    data: null
  });
}

module.exports = errorHandler;