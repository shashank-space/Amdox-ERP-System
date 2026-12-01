import { Router } from "express";
import {
  getPaymentRuns,
  createPaymentRun,
  updatePaymentRunStatus,
} from "../../controllers/finance/paymentRunController";

const router = Router();

router.get("/", getPaymentRuns);
router.post("/", createPaymentRun);
router.patch("/:id/status", updatePaymentRunStatus);

export default router;
