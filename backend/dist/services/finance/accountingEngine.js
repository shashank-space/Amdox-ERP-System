"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class AccountingEngine {
    validateEntry(debitAmount, creditAmount) {
        return debitAmount === creditAmount;
    }
    createJournalEntry(debitAccount, creditAccount, amount) {
        if (!this.validateEntry(amount, amount)) {
            throw new Error("Debit and Credit amounts must match");
        }
        return {
            debitAccount,
            creditAccount,
            amount,
            createdAt: new Date(),
        };
    }
}
exports.default = new AccountingEngine();
