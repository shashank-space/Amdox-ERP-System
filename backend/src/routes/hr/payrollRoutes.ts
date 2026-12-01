import { Router } from "express";
import authMiddleware from "../../middleware/auth.middleware";
import {
  getPayrolls,
  processPayroll,
  updatePayrollStatus,
  calculatePayroll,
} from "../../controllers/hr/payrollController";

const router = Router();

router.use(authMiddleware);

router.get("/", getPayrolls);
router.post("/", processPayroll);
router.patch("/:id/status", updatePayrollStatus);
router.post("/calculate", calculatePayroll);

export default router;
