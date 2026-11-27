import RoleRepository from "../../repositories/rbac/RoleRepository";

class RoleService {
  create(data: any) {
    return RoleRepository.create(data);
  }

  getAll() {
    return RoleRepository.findAll();
  }

  getById(id: string) {
    return RoleRepository.findById(id);
  }

  update(id: string, data: any) {
    return RoleRepository.update(id, data);
  }

  delete(id: string) {
    return RoleRepository.delete(id);
  }
}

export default new RoleService();