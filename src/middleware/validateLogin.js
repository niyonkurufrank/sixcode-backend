function validateLogin(req, res, next) {
  const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (!email || !password) {
    const errors = [];
    if (!email) errors.push({ field: "email", message: "Email is required" });
    if (!password) errors.push({ field: "password", message: "Password is required" });

    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
      data: null
    });
  }

  req.body = { ...req.body, email, password };
  next();
}

module.exports = validateLogin;