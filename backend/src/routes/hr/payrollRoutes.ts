import { Router } from "express";
import {
  calculatePayroll,
} from "../../controllers/hr/payrollController";

const router = Router();

router.post(
  "/calculate",
  calculatePayroll
);

export default router;