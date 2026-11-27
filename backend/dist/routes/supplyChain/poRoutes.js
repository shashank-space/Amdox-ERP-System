"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const poController_1 = require("../../controllers/supplyChain/poController");
const router = (0, express_1.Router)();
router.get("/", poController_1.getPOs);
router.post("/", poController_1.createPO);
exports.default = router;
