"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WidgetType = void 0;
const mongoose_1 = require("mongoose");
var WidgetType;
(function (WidgetType) {
    WidgetType["KPI"] = "KPI";
    WidgetType["CHART"] = "CHART";
    WidgetType["TABLE"] = "TABLE";
    WidgetType["METRIC"] = "METRIC";
    WidgetType["REPORT"] = "REPORT";
})(WidgetType || (exports.WidgetType = WidgetType = {}));
const widgetSchema = new mongoose_1.Schema({
    tenantId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Tenant",
        required: true,
        index: true,
    },
    dashboardId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Dashboard",
        required: true,
    },
    title: {
        type: String,
        required: true,
        trim: true,
    },
    type: {
        type: String,
        enum: Object.values(WidgetType),
        required: true,
    },
    dataSource: {
        type: String,
        required: true,
    },
    configuration: {
        type: mongoose_1.Schema.Types.Mixed,
        default: {},
    },
    position: {
        x: {
            type: Number,
            default: 0,
        },
        y: {
            type: Number,
            default: 0,
        },
        w: {
            type: Number,
            default: 4,
        },
        h: {
            type: Number,
            default: 4,
        },
    },
}, {
    timestamps: true,
});
exports.default = (0, mongoose_1.model)("Widget", widgetSchema);
