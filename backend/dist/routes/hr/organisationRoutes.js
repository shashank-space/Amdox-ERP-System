"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const organisationController_1 = require("../../controllers/hr/organisationController");
const router = (0, express_1.Router)();
router.get("/", organisationController_1.getOrganisation);
exports.default = router;
