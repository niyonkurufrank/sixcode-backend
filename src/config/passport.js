const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const { Strategy: JwtStrategy, ExtractJwt } = require("passport-jwt");
const bcrypt = require("bcryptjs");
const userModel = require("../models/userModel");
const { JWT_SECRET } = require("./env");

passport.use(
  new LocalStrategy(
    { usernameField: "email", session: false },
    async (email, password, done) => {
      try {
        const user = await userModel.findByEmail(email.toLowerCase().trim());
        if (!user) {
          return done(null, false, { message: "Invalid email or password" });
        }

        const matches = await bcrypt.compare(password, user.password);
        if (!matches) {
          return done(null, false, { message: "Invalid email or password" });
        }

        const { password: _password, ...safeUser } = user;
        return done(null, safeUser);
      } catch (error) {
        return done(error);
      }
    }
  )
);

passport.use(
  new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: JWT_SECRET
    },
    async (payload, done) => {
      try {
        const user = await userModel.findById(payload.id);
        if (!user) {
          return done(null, false);
        }

        const { password: _password, ...safeUser } = user;
        return done(null, safeUser);
      } catch (error) {
        return done(error);
      }
    }
  )
);

module.exports = passport;