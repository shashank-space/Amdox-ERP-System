"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const authorize = (...roles) => (req, res, next) => {
    if (!req.user) {
        res.status(401).json({
            success: false,
            message: "Unauthorized",
        });
        return;
    }
    if (!roles.includes(req.user.role)) {
        res.status(403).json({
            success: false,
            message: "Forbidden. You don't have permission to access this resource.",
        });
        return;
    }
    next();
};
exports.default = authorize;
