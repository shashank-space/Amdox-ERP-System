"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const JournalEntry_1 = __importDefault(require("../../models/finance/JournalEntry"));
const baseRepository_1 = require("../baseRepository");
class LedgerRepository extends baseRepository_1.BaseRepository {
    constructor() {
        super(JournalEntry_1.default);
    }
    async findByAccount(accountId) {
        return JournalEntry_1.default.find({
            $or: [
                { debitAccount: accountId },
                { creditAccount: accountId },
            ],
        });
    }
}
exports.default = new LedgerRepository();
