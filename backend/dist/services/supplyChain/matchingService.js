"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MatchingService {
    matchDocuments(poAmount, receiptAmount, invoiceAmount) {
        return (poAmount === receiptAmount &&
            receiptAmount === invoiceAmount);
    }
}
exports.default = new MatchingService();
