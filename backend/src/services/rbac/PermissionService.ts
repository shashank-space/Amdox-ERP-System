import PermissionRepository from "../../repositories/rbac/PermissionRepository";

class PermissionService {
  create(data: any) {
    return PermissionRepository.create(data);
  }

  getAll() {
    return PermissionRepository.findAll();
  }

  getById(id: string) {
    return PermissionRepository.findById(id);
  }

  update(id: string, data: any) {
    return PermissionRepository.update(id, data);
  }

  delete(id: string) {
    return PermissionRepository.delete(id);
  }
}

export default new PermissionService();