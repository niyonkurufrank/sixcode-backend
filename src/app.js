const passport = require("./config/passport");
const authRouter = require("./routers/authRouter");
const express = require("express");
const healthRouter = require("./routers/healthRoutes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const blogRouter = require("./routers/blogRouter");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Portfolio API is running"
  });
});

app.use("/api/v1/health", healthRouter);
app.use("/api/v1/blogs", blogRouter);
app.use("/api/v1/auth", authRouter);
app.use(notFound);
app.use(errorHandler);

module.exports = app;