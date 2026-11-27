import { Router } from "express";
import {
  getUsers,
  getUser
} from "../controllers/userController";

import authMiddleware from "../middleware/auth.middleware";

const router = Router();

router.get("/", authMiddleware, getUsers);

router.get(
  "/:id",
  authMiddleware,
  getUser
);

export default router;