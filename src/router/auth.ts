import express from "express";
import { loginUser, registerUser } from "../controller/authController";
import { validateBody } from "../middleware/validate.middleware";
import * as auth from "../schemas/auth.schema";

const router = express.Router();

router.post("/login", validateBody(auth.loginSchema), loginUser);
router.post("/register", validateBody(auth.createUserSchema), registerUser);
export default router;
