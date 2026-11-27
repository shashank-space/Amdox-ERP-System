import permissionRepository from "../../repositories/settings/permission.repository";

class PermissionService {
  async createPermission(data: any) {
    return await permissionRepository.create(data);
  }

  async getPermissions() {
    return await permissionRepository.findAll();
  }

  async getPermissionById(id: string) {
    return await permissionRepository.findById(id);
  }

  async updatePermission(id: string, data: any) {
    return await permissionRepository.update(id, data);
  }

  async deletePermission(id: string) {
    return await permissionRepository.delete(id);
  }
}

export default new PermissionService();