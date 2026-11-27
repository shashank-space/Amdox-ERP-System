"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTenant = exports.getTenants = void 0;
const tenantService_1 = __importDefault(require("../services/tenantService"));
const getTenants = async (req, res) => {
    const tenants = await tenantService_1.default.getAllTenants();
    return res.status(200).json({
        success: true,
        data: tenants,
    });
};
exports.getTenants = getTenants;
const getTenant = async (req, res) => {
    const tenant = await tenantService_1.default.getTenantById(req.params.id);
    return res.status(200).json({
        success: true,
        data: tenant,
    });
};
exports.getTenant = getTenant;
