import { Router } from "express";
import {
  getAttendance,
  markAttendance,
} from "../../controllers/hr/attendanceController";

const router = Router();

router.get("/", getAttendance);

router.post("/", markAttendance);

export default router;