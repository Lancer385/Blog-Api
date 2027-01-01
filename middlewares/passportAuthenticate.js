import passport from "passport";

export const localAuthenticate = passport.authenticate("local", {
  session: false,
});
export const jwtAuthenticate = passport.authenticate("jwt", { session: false });
