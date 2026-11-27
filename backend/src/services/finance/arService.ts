import invoiceRepository from "../../repositories/finance/invoiceRepository";

class ARService {
  async getInvoices() {
    return invoiceRepository.findAll();
  }

  async getInvoice(id: string) {
    return invoiceRepository.findById(id);
  }

  async createInvoice(data: any) {
    return invoiceRepository.create(data);
  }

  async getOverdueInvoices() {
    return invoiceRepository.findOverdueInvoices();
  }
}

export default new ARService();