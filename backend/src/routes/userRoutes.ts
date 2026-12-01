import { Router } from "express";

import {
  getUsers,
  getUser,
  createUser,
  updateUserById,
  deleteUserById,
  updateProfile,
} from "../controllers/userController";

import authMiddleware from "../middleware/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getUsers);
router.post("/", createUser);
router.put("/profile", updateProfile);
router.get("/:id", getUser);
router.put("/:id", updateUserById);
router.delete("/:id", deleteUserById);

export default router;
