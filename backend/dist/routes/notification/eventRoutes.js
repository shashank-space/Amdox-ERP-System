"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const eventController_1 = __importDefault(require("../../controllers/notification/eventController"));
const auth_middleware_1 = __importDefault(require("../../middleware/auth.middleware"));
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.post("/", eventController_1.default.create);
router.get("/", eventController_1.default.getAll);
router.get("/pending", eventController_1.default.getPending);
router.get("/:id", eventController_1.default.getById);
exports.default = router;
