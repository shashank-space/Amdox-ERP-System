"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
class WebhookDeliveryService {
    async send(url, payload) {
        await axios_1.default.post(url, payload, {
            timeout: 10000,
        });
    }
}
exports.default = new WebhookDeliveryService();
