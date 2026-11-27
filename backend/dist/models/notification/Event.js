"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventStatus = void 0;
const mongoose_1 = require("mongoose");
var EventStatus;
(function (EventStatus) {
    EventStatus["PENDING"] = "PENDING";
    EventStatus["PROCESSED"] = "PROCESSED";
    EventStatus["FAILED"] = "FAILED";
})(EventStatus || (exports.EventStatus = EventStatus = {}));
const eventSchema = new mongoose_1.Schema({
    tenantId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Tenant",
        required: true,
        index: true,
    },
    eventType: {
        type: String,
        required: true,
    },
    entityType: {
        type: String,
        required: true,
    },
    entityId: {
        type: String,
        required: true,
    },
    payload: {
        type: mongoose_1.Schema.Types.Mixed,
        required: true,
    },
    status: {
        type: String,
        enum: Object.values(EventStatus),
        default: EventStatus.PENDING,
    },
    processedAt: Date,
}, {
    timestamps: true,
});
exports.default = (0, mongoose_1.model)("Event", eventSchema);
