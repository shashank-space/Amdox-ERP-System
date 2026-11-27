"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const webhookController_1 = __importDefault(require("../../controllers/notification/webhookController"));
const auth_middleware_1 = __importDefault(require("../../middleware/auth.middleware"));
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.post("/", webhookController_1.default.create);
router.get("/", webhookController_1.default.getAll);
router.get("/:id", webhookController_1.default.getById);
router.put("/:id", webhookController_1.default.update);
router.delete("/:id", webhookController_1.default.delete);
exports.default = router;
