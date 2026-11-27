import tenantRepository from "../repositories/tenantRepository";

class TenantService {
  async getAllTenants() {
    return tenantRepository.findAll();
  }

  async getTenantById(id: string) {
    return tenantRepository.findById(id);
  }

  async createTenant(data: any) {
    return tenantRepository.create(data);
  }

  async updateTenant(
    id: string,
    data: any
  ) {
    return tenantRepository.update(id, data);
  }

  async deleteTenant(id: string) {
    return tenantRepository.delete(id);
  }
}

export default new TenantService();