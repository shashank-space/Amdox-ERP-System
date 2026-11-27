"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportStatus = void 0;
const mongoose_1 = require("mongoose");
var ReportStatus;
(function (ReportStatus) {
    ReportStatus["PENDING"] = "PENDING";
    ReportStatus["PROCESSING"] = "PROCESSING";
    ReportStatus["COMPLETED"] = "COMPLETED";
    ReportStatus["FAILED"] = "FAILED";
})(ReportStatus || (exports.ReportStatus = ReportStatus = {}));
const reportSchema = new mongoose_1.Schema({
    tenantId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Tenant",
        required: true,
        index: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    reportType: {
        type: String,
        required: true,
    },
    generatedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    fileUrl: {
        type: String,
    },
    status: {
        type: String,
        enum: Object.values(ReportStatus),
        default: ReportStatus.PENDING,
    },
    parameters: {
        type: mongoose_1.Schema.Types.Mixed,
        default: {},
    },
    generatedAt: {
        type: Date,
    },
}, {
    timestamps: true,
});
exports.default = (0, mongoose_1.model)("Report", reportSchema);
