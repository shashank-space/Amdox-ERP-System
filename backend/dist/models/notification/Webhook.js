"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhookStatus = void 0;
const mongoose_1 = require("mongoose");
var WebhookStatus;
(function (WebhookStatus) {
    WebhookStatus["ACTIVE"] = "ACTIVE";
    WebhookStatus["INACTIVE"] = "INACTIVE";
})(WebhookStatus || (exports.WebhookStatus = WebhookStatus = {}));
const webhookSchema = new mongoose_1.Schema({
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
    url: {
        type: String,
        required: true,
        trim: true,
    },
    events: [
        {
            type: String,
            required: true,
        },
    ],
    secret: {
        type: String,
    },
    status: {
        type: String,
        enum: Object.values(WebhookStatus),
        default: WebhookStatus.ACTIVE,
    },
    lastTriggeredAt: Date,
}, {
    timestamps: true,
});
exports.default = (0, mongoose_1.model)("Webhook", webhookSchema);
