import JournalEntry from "../../models/finance/JournalEntry";
import { BaseRepository } from "../baseRepository";

class LedgerRepository extends BaseRepository<any> {
  constructor() {
    super(JournalEntry);
  }

  async findByAccount(accountId: string) {
    return JournalEntry.find({
      $or: [
        { debitAccount: accountId },
        { creditAccount: accountId },
      ],
    });
  }
}

export default new LedgerRepository();