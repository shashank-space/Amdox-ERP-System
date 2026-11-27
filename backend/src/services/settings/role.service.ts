import roleRepository from "../../repositories/settings/role.repository";

class RoleService {
  async createRole(data: any) {
    return await roleRepository.create(data);
  }

  async getRoles() {
    return await roleRepository.findAll();
  }

  async getRoleById(id: string) {
    return await roleRepository.findById(id);
  }

  async updateRole(id: string, data: any) {
    return await roleRepository.update(id, data);
  }

  async deleteRole(id: string) {
    return await roleRepository.delete(id);
  }
}

export default new RoleService();