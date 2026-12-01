import { Router } from "express";
import {
  getPayments,
  createPayment,
  updatePaymentStatus,
} from "../../controllers/finance/apController";

const router = Router();

router.get("/", getPayments);
router.post("/", createPayment);
router.patch("/:id/status", updatePaymentStatus);

export default router;
