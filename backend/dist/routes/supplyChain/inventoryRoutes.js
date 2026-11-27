"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const inventoryController_1 = require("../../controllers/supplyChain/inventoryController");
const router = (0, express_1.Router)();
router.get("/", inventoryController_1.getInventory);
router.post("/", inventoryController_1.createInventoryItem);
router.get("/reorder-suggestions", inventoryController_1.getReorderSuggestions);
exports.default = router;
