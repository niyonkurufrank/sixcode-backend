const passport = require("passport");

function requireAuth(req, res, next) {
  passport.authenticate("jwt", { session: false }, (error, user) => {
    if (error) {
      return next(error);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required"
      });
    }

    req.user = user;
    next();
  })(req, res, next);
}

module.exports = requireAuth;