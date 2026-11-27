"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const budgetController_1 = __importDefault(require("../../controllers/project/budgetController"));
const auth_middleware_1 = __importDefault(require("../../middleware/auth.middleware"));
const router = (0, express_1.Router)();
router.use(auth_middleware_1.default);
router.post("/", budgetController_1.default.create);
router.get("/project/:projectId", budgetController_1.default.getByProject);
router.get("/utilization/:projectId", budgetController_1.default.getUtilization);
router.put("/:id", budgetController_1.default.update);
router.delete("/:id", budgetController_1.default.delete);
exports.default = router;
