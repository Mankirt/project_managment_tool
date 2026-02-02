import {Router} from "express";

import { registerUser, login, logoutUser } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validator.middleware.js";
import { userLoginValidor, userRegisterValidator } from "../validators/index.js";
import {verifyJWT} from "../middlewares/auth.middlewares.js"

const router = Router();

router.route("/register").post(userRegisterValidator(), validate, registerUser);
router.route("/login").post(userLoginValidor(),validate,login);
router.route("/logout").post(verifyJWT, logoutUser);
export default router;