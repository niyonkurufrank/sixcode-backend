function validateRegister(req, res, next) {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: [{ field: "name", message: "Name is required" }],
      data: null
    });
  }

  if (name.length > 50) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: [{ field: "name", message: "Name must be 50 characters or fewer" }],
      data: null
    });
  }

  if (!email) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: [{ field: "email", message: "Email is required" }],
      data: null
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: [{ field: "email", message: "Valid email is required" }],
      data: null
    });
  }

  if (password.length < 8) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: [{ field: "password", message: "Password must be at least 8 characters" }],
      data: null
    });
  }

  req.body = { ...req.body, name, email, password };
  next();
}

module.exports = validateRegister;