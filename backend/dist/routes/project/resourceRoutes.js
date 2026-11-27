"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const resourceController_1 = __importDefault(require("../../controllers/project/resourceController"));
const auth_middleware_1 = __importDefault(require("../../middleware/auth.middleware"));
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.post("/", resourceController_1.default.create);
router.get("/project/:projectId", resourceController_1.default.getByProject);
router.put("/:id", resourceController_1.default.update);
router.delete("/:id", resourceController_1.default.delete);
exports.default = router;
