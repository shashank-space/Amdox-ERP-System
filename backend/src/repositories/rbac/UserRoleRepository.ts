import UserRole from "../../models/rbac/UserRole";

class UserRoleRepository {
  async create(data: any) {
    return UserRole.create(data);
  }

  async findAll() {
    return UserRole.find()
      .populate("userId")
      .populate("roleId");
  }

  async findByUser(userId: string) {
    return UserRole.find({ userId })
      .populate("roleId");
  }

  async delete(id: string) {
    return UserRole.findByIdAndDelete(id);
  }
}

export default new UserRoleRepository();