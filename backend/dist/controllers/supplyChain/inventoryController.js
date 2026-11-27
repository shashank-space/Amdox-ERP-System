"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReorderSuggestions = exports.createInventoryItem = exports.getInventory = void 0;
const inventoryService_1 = __importDefault(require("../../services/supplyChain/inventoryService"));
const reorderService_1 = __importDefault(require("../../services/supplyChain/reorderService"));
const getInventory = async (req, res) => {
    const inventory = await inventoryService_1.default.getInventory();
    res.status(200).json({
        success: true,
        data: inventory,
    });
};
exports.getInventory = getInventory;
const createInventoryItem = async (req, res) => {
    const item = await inventoryService_1.default.createItem(req.body);
    res.status(201).json({
        success: true,
        data: item,
    });
};
exports.createInventoryItem = createInventoryItem;
const getReorderSuggestions = async (req, res) => {
    const suggestions = await reorderService_1.default.generateReorderSuggestions();
    res.status(200).json({
        success: true,
        data: suggestions,
    });
};
exports.getReorderSuggestions = getReorderSuggestions;
