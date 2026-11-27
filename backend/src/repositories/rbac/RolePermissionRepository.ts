import RolePermission from "../../models/rbac/RolePermission";

class RolePermissionRepository {
  async create(data: any) {
    return RolePermission.create(data);
  }

  async findByRole(roleId: string) {
    return RolePermission.find({ roleId })
      .populate("permissionId");
  }

  async delete(id: string) {
    return RolePermission.findByIdAndDelete(id);
  }
}

export default new RolePermissionRepository();