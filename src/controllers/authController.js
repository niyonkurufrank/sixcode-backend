const bcrypt = require("bcryptjs");
const passport = require("passport");
const userModel = require("../models/userModel");
const generateToken = require("../helpers/generateToken");

async function register(req, res, next) {
  try {
    const name = req.body.name.trim();
    const email = req.body.email.toLowerCase().trim();
    const existing = await userModel.findByEmail(email);

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists"
      });
    }

    const password = await bcrypt.hash(req.body.password, 10);
    const user = await userModel.create({ name, email, password });

    res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: { user, token: generateToken(user) }
    });
  } catch (error) {
    next(error);
  }
}

function login(req, res, next) {
  passport.authenticate("local", { session: false }, (error, user, info) => {
    if (error) {
      return next(error);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: info?.message || "Invalid email or password"
      });
    }

    res.status(200).json({
      success: true,
      message: "Logged in successfully",
      data: { user, token: generateToken(user) }
    });
  })(req, res, next);
}

function me(req, res) {
  res.status(200).json({
    success: true,
    message: "Current user",
    data: req.user
  });
}

module.exports = { register, login, me };