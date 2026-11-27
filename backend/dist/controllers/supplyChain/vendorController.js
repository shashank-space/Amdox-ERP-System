"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createVendor = exports.getVendors = void 0;
const vendorService_1 = __importDefault(require("../../services/supplyChain/vendorService"));
const getVendors = async (req, res) => {
    const vendors = await vendorService_1.default.getVendors();
    res.status(200).json({
        success: true,
        data: vendors,
    });
};
exports.getVendors = getVendors;
const createVendor = async (req, res) => {
    const vendor = await vendorService_1.default.createVendor(req.body);
    res.status(201).json({
        success: true,
        data: vendor,
    });
};
exports.createVendor = createVendor;
