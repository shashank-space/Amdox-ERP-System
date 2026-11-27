"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tenantContext = (req, res, next) => {
    const tenantId = req.headers["x-tenant-id"];
    req.body.tenantId = tenantId;
    next();
};
exports.default = tenantContext;
