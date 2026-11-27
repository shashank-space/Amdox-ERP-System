import { Router } from "express";

import {
  getUsers,
  getUser,
  updateProfile,
} from "../controllers/userController";

import authMiddleware from "../middleware/auth.middleware";

const router = Router();

router.get(
  "/",
  authMiddleware,
  getUsers
);

router.put(
  "/profile",
  authMiddleware,
  updateProfile
);

router.get(
  "/:id",
  authMiddleware,
  getUser
);

export default router;