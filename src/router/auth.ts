import express from "express";
import { loginUser } from "../controller/authController";
import { validateBody } from "../middleware/validate.middleware";
import * as auth from "../schemas/auth.schema";

const router = express.Router();

router.post("/login", validateBody(auth.loginSchema), loginUser);
export default router;
