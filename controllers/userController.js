import { hash } from "bcryptjs";
import { signupUser } from "../db/userQueries.js";
import jwt from "jsonwebtoken";

const { sign } = jwt;

async function getuser(req, res) {
  res.json(req.user);
}

async function login(req, res) {
  const token = sign({ user: req.user.id }, process.env.SECRET);
  res.json({ token });
}

async function signup(req, res, next) {
  const hashedPassword = await hash(req.body.password, 10);
  try {
    await signupUser(req.body.username, hashedPassword);
    return next();
  } catch (err) {
    return next(err);
  }
}

export { getuser, login, signup };
