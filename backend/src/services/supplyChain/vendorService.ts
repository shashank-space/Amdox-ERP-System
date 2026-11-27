import vendorRepository from "../../repositories/supplyChain/vendorRepository";

class VendorService {
  async getVendors() {
    return vendorRepository.findAll();
  }

  async createVendor(data: any) {
    return vendorRepository.create(data);
  }

  async getActiveVendors() {
    return vendorRepository.getActiveVendors();
  }
}

export default new VendorService();