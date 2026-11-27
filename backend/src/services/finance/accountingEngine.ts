class AccountingEngine {
  validateEntry(
    debitAmount: number,
    creditAmount: number
  ): boolean {
    return debitAmount === creditAmount;
  }

  createJournalEntry(
    debitAccount: string,
    creditAccount: string,
    amount: number
  ) {
    if (!this.validateEntry(amount, amount)) {
      throw new Error(
        "Debit and Credit amounts must match"
      );
    }

    return {
      debitAccount,
      creditAccount,
      amount,
      createdAt: new Date(),
    };
  }
}

export default new AccountingEngine();