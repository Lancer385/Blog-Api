import { Router } from "express";
import { getuser, login, signup } from "../controllers/userController.js";
import {
  jwtAuthenticate,
  localAuthenticate,
} from "../middlewares/passportAuthenticate.js";

const userRouter = Router();

userRouter.post("/signup", signup, localAuthenticate, login);
userRouter.post("/log-in", localAuthenticate, login);
userRouter.get("/profile", jwtAuthenticate, getuser);
export default userRouter;
