import UserRoleRepository from "../../repositories/rbac/UserRoleRepository";

class UserRoleService {
  assignRole(data: any) {
    return UserRoleRepository.create(data);
  }

  getUserRoles(userId: string) {
    return UserRoleRepository.findByUser(userId);
  }

  removeRole(id: string) {
    return UserRoleRepository.delete(id);
  }
}

export default new UserRoleService();