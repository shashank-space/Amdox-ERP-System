import poRepository from "../../repositories/supplyChain/poRepository";

class POService {
  async getAllPOs() {
    return poRepository.findAll();
  }

  async getPOById(id: string) {
    return poRepository.findById(id);
  }

  async createPO(data: any) {
    return poRepository.create(data);
  }

  async updatePO(
    id: string,
    data: any
  ) {
    return poRepository.update(id, data);
  }

  async deletePO(id: string) {
    return poRepository.delete(id);
  }
}

export default new POService();