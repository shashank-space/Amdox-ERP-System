"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const payrollController_1 = require("../../controllers/hr/payrollController");
const router = (0, express_1.Router)();
router.post("/calculate", payrollController_1.calculatePayroll);
exports.default = router;
