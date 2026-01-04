import express from "express";
import * as UserControllers from "../app/controllers/user.controller.js";

const userRouter = express.Router();

userRouter.post("/findUser", UserControllers.findUser);
userRouter.post("/findUsers", UserControllers.findUsers);
userRouter.post("/downloadYT", UserControllers.downloadYT);

export default userRouter