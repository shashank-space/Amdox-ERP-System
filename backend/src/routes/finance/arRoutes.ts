import { Router } from "express";
import {
  getInvoices,
  createInvoice,
} from "../../controllers/finance/arController";

const router = Router();

router.get("/", getInvoices);

router.post("/", createInvoice);

export default router;