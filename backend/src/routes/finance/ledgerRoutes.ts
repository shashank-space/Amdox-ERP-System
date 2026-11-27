import { Router } from "express";

import authMiddleware from "../../middleware/auth.middleware";

import {
  getLedgerEntries,
  getLedgerEntry,
  createLedgerEntry,
  updateLedgerEntry,
  deleteLedgerEntry,
} from "../../controllers/finance/ledgerController";

const router = Router();

/* =========================================================
   ALL LEDGER ROUTES REQUIRE AUTHENTICATION
========================================================= */

router.get(
  "/",
  authMiddleware,
  getLedgerEntries
);

router.get(
  "/:id",
  authMiddleware,
  getLedgerEntry
);

router.post(
  "/",
  authMiddleware,
  createLedgerEntry
);

router.put(
  "/:id",
  authMiddleware,
  updateLedgerEntry
);

router.delete(
  "/:id",
  authMiddleware,
  deleteLedgerEntry
);

export default router;