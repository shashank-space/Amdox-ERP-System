"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const budgetSchema = new mongoose_1.Schema({
    tenantId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Tenant",
        required: true,
    },
    projectId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Project",
        required: true,
        unique: true,
    },
    plannedBudget: {
        type: Number,
        required: true,
    },
    actualCost: {
        type: Number,
        default: 0,
    },
    currency: {
        type: String,
        default: "USD",
    },
}, {
    timestamps: true,
});
exports.default = (0, mongoose_1.model)("Budget", budgetSchema);
