import express from "express";
import {
  createUser,
  getUserById,
  getUsers,
  updateUserById,
} from "../controller/userController";
import { validateBody } from "../middleware/validate.middleware";
import * as users from "../schemas/user.schema";

const router = express.Router();

router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", validateBody(users.createUserSchema), createUser);
router.put("/:id", validateBody(users.updateUserSchema), updateUserById);

export default router;
