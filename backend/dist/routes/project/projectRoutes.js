"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const projectController_1 = __importDefault(require("../../controllers/project/projectController"));
const auth_middleware_1 = __importDefault(require("../../middleware/auth.middleware"));
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.post("/", projectController_1.default.create);
router.get("/", projectController_1.default.getAll);
router.get("/:id", projectController_1.default.getById);
router.put("/:id", projectController_1.default.update);
router.delete("/:id", projectController_1.default.delete);
exports.default = router;
