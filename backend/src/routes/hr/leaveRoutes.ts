
import { Router } from "express";

import authMiddleware from "../../middleware/auth.middleware";

import {
  getLeaves,
  applyLeave,
  approveLeave,
  rejectLeave,
} from "../../controllers/hr/leaveController";

const router = Router();

router.use(authMiddleware);

router.get("/", getLeaves);
router.post("/", applyLeave);
router.patch("/:id/approve", approveLeave);
router.patch("/:id/reject", rejectLeave);

export default router;
