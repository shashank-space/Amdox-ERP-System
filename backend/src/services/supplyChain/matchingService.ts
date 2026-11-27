class MatchingService {
  matchDocuments(
    poAmount: number,
    receiptAmount: number,
    invoiceAmount: number
  ) {
    return (
      poAmount === receiptAmount &&
      receiptAmount === invoiceAmount
    );
  }
}

export default new MatchingService();