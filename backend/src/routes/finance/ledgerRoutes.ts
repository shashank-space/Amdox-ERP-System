import { Router } from "express";
import {
  getLedgerEntries,
  createLedgerEntry,
} from "../../controllers/finance/ledgerController";

const router = Router();

router.get("/", getLedgerEntries);

router.post("/", createLedgerEntry);

export default router;