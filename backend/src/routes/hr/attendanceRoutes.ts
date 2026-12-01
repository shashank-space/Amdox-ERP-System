import { Router } from "express";
import authMiddleware from "../../middleware/auth.middleware";
import {
  getAttendance,
  markAttendance,
} from "../../controllers/hr/attendanceController";

const router = Router();

router.use(authMiddleware);

router.get("/", getAttendance);
router.post("/", markAttendance);

export default router;
