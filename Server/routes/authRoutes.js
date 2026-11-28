import express from "express";

import {
  register,
  verifyEmail,
  login,
  googleAuth,
  forgotPassword,
  resetPassword,
  logOut,
} from "../controller/authController.js";

const authRouter = express.Router();

// Normal Email Authentication
authRouter.post("/register", register);
authRouter.post("/verify-email", verifyEmail);
authRouter.post("/login", login);

// Google Authentication
authRouter.post("/google", googleAuth);

// Password Reset
authRouter.post("/forgot-password", forgotPassword);
authRouter.post("/reset-password/:token", resetPassword);

// Logout
authRouter.post("/logout", logOut);

export default authRouter;