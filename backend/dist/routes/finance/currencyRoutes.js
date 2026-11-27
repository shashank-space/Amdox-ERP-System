"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const currencyController_1 = require("../../controllers/finance/currencyController");
const router = (0, express_1.Router)();
router.get("/", currencyController_1.getCurrencies);
router.post("/", currencyController_1.createCurrency);
exports.default = router;
