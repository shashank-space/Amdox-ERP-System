import { Router } from "express";
import {
  getInvoices,
  createInvoice,
  updateInvoiceStatus,
} from "../../controllers/finance/arController";

const router = Router();

router.get("/", getInvoices);
router.post("/", createInvoice);
router.patch("/:id/status", updateInvoiceStatus);

export default router;
