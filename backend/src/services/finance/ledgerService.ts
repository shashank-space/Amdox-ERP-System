import ledgerRepository from "../../repositories/finance/ledgerRepository";

class LedgerService {
  async getAllEntries() {
    return ledgerRepository.findAll();
  }

  async getEntryById(id: string) {
    return ledgerRepository.findById(id);
  }

  async createEntry(data: any) {
    return ledgerRepository.create(data);
  }

  async deleteEntry(id: string) {
    return ledgerRepository.delete(id);
  }
}

export default new LedgerService();