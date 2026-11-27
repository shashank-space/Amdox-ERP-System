"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const arController_1 = require("../../controllers/finance/arController");
const router = (0, express_1.Router)();
router.get("/", arController_1.getInvoices);
router.post("/", arController_1.createInvoice);
exports.default = router;
