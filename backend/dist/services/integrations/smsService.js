"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class SmsService {
    async sendSMS(phoneNumber, message) {
        console.log(`SMS sent to ${phoneNumber}: ${message}`);
        /**
         * Twilio Integration Later
         */
    }
}
exports.default = new SmsService();
