import paymentRepository from "../../repositories/finance/paymentRepository";

class APService {
  async getPayments() {
    return paymentRepository.findAll();
  }

  async createPayment(data: any) {
    return paymentRepository.create(data);
  }

  async getPayment(id: string) {
    return paymentRepository.findById(id);
  }
}

export default new APService();