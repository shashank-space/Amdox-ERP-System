"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOrganisation = void 0;
const organisationService_1 = __importDefault(require("../../services/hr/organisationService"));
const getOrganisation = async (req, res) => {
    const organisation = await organisationService_1.default.getOrganisationInfo();
    res.status(200).json({
        success: true,
        data: organisation,
    });
};
exports.getOrganisation = getOrganisation;
