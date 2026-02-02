import {Router} from "express";

import { registerUser, login } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validator.middleware.js";
import { userLoginValidor, userRegisterValidator } from "../validators/index.js";


const router = Router();

router.route("/register").post(userRegisterValidator(), validate, registerUser);
router.route("/login").post(userLoginValidor(),validate,login);
export default router;