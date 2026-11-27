"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const vendorController_1 = require("../../controllers/supplyChain/vendorController");
const router = (0, express_1.Router)();
router.get("/", vendorController_1.getVendors);
router.post("/", vendorController_1.createVendor);
exports.default = router;
