"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const notificationController_1 = __importDefault(require("../../controllers/notification/notificationController"));
const auth_middleware_1 = __importDefault(require("../../middleware/auth.middleware"));
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.post("/", notificationController_1.default.create);
router.get("/", notificationController_1.default.getAll);
router.get("/me", notificationController_1.default.getMyNotifications);
router.get("/:id", notificationController_1.default.getById);
router.patch("/:id/read", notificationController_1.default.markAsRead);
router.delete("/:id", notificationController_1.default.delete);
exports.default = router;
