import Invoice from "../../models/finance/Invoice";
import { BaseRepository } from "../baseRepository";

class InvoiceRepository extends BaseRepository<any> {
  constructor() {
    super(Invoice);
  }

  async findOverdueInvoices() {
    return Invoice.find({
      status: "OVERDUE",
    });
  }
}

export default new InvoiceRepository();