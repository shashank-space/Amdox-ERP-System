import RolePermission from "../../models/settings/RolePermission";
import type { Model } from "mongoose";

type IRolePermission = typeof RolePermission extends Model<infer U> ? U : any;

class RolePermissionRepository {
  async assignPermission(
    data: Partial<IRolePermission>
  ): Promise<IRolePermission> {
    return await RolePermission.create(data);
  }

  async findPermissionsByRole(roleId: string) {
    return await RolePermission.find({ role: roleId }).populate("permission");
  }

  async findRolesByPermission(permissionId: string) {
    return await RolePermission.find({
      permission: permissionId,
    }).populate("role");
  }

  async removePermission(roleId: string, permissionId: string) {
    return await RolePermission.findOneAndDelete({
      role: roleId,
      permission: permissionId,
    });
  }
}

export default new RolePermissionRepository();