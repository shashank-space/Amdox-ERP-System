"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const widgetController_1 = __importDefault(require("../../controllers/dashboard/widgetController"));
const auth_middleware_1 = __importDefault(require("../../middleware/auth.middleware"));
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.post("/", widgetController_1.default.create);
router.get("/dashboard/:dashboardId", widgetController_1.default.getByDashboard);
router.get("/:id", widgetController_1.default.getById);
router.put("/:id", widgetController_1.default.update);
router.delete("/:id", widgetController_1.default.delete);
exports.default = router;
