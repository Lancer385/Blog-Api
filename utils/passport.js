import { compare } from "bcryptjs";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JWTStrategy, ExtractJwt } from "passport-jwt";
import { getUserByID, getUserByUsername } from "../db/userQueries.js";
import passport from "passport";

const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.SECRET,
};

passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      const user = await getUserByUsername(username);
      if (!user) {
        return done(null, false);
      }
      const match = await compare(password, user.password);
      if (!match) {
        return done(null, false);
      }
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  }),
);

passport.use(
  new JWTStrategy(opts, async (jwt_payload, done) => {
    console.log(jwt_payload);
    try {
      const user = await getUserByID(jwt_payload.user);
      if (!user) {
        return done(null, false);
      }
      done(null, user.id);
    } catch (error) {
      return done(error);
    }
  }),
);
