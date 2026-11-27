"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPO = exports.getPOs = void 0;
const poService_1 = __importDefault(require("../../services/supplyChain/poService"));
const getPOs = async (req, res) => {
    const pos = await poService_1.default.getAllPOs();
    res.status(200).json({
        success: true,
        data: pos,
    });
};
exports.getPOs = getPOs;
const createPO = async (req, res) => {
    const po = await poService_1.default.createPO(req.body);
    res.status(201).json({
        success: true,
        data: po,
    });
};
exports.createPO = createPO;
