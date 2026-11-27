import UserRole, { IUserRole } from "../../models/settings/UserRole";

class UserRoleRepository {
  async assignRole(data: Partial<IUserRole>): Promise<IUserRole> {
    return await UserRole.create(data);
  }

  async findRolesByUser(userId: string) {
    return await UserRole.find({ user: userId }).populate("role");
  }

  async findUsersByRole(roleId: string) {
    return await UserRole.find({ role: roleId }).populate("user");
  }

  async removeRole(userId: string, roleId: string) {
    return await UserRole.findOneAndDelete({
      user: userId,
      role: roleId,
    });
  }
}

export default new UserRoleRepository();