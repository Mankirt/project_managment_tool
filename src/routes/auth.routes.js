import {Router} from "express";

import { registerUser, login, logoutUser, verifyEmail, refreshAccessToken, forgotPasswordRequest, resetForgotPassword } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validator.middleware.js";
import { userLoginValidor, userRegisterValidator, userForgotPasswordValidator, userResetForgotPasswordValidator } from "../validators/index.js";
import {verifyJWT} from "../middlewares/auth.middlewares.js"

const router = Router();
//unsecured routes
router.route("/register").post(userRegisterValidator(), validate, registerUser);
router.route("/login").post(userLoginValidor(),validate,login);
router.route("/verify-email/:verificationToken").get(verifyEmail);
router.route("/refresh-token").post(refreshAccessToken);
router.route("/forgot-password").post(userForgotPasswordValidator(),validate,forgotPasswordRequest);
router.route("/reset-password/:resetToken").post(userResetForgotPasswordValidator(),validate,resetForgotPassword);

//secure routes
router.route("/logout").post(verifyJWT, logoutUser);
export default router;