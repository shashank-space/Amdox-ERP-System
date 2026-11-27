"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ledgerController_1 = require("../../controllers/finance/ledgerController");
const router = (0, express_1.Router)();
router.get("/", ledgerController_1.getLedgerEntries);
router.post("/", ledgerController_1.createLedgerEntry);
exports.default = router;
