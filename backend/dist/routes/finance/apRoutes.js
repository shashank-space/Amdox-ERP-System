"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const apController_1 = require("../../controllers/finance/apController");
const router = (0, express_1.Router)();
router.get("/", apController_1.getPayments);
router.post("/", apController_1.createPayment);
exports.default = router;
