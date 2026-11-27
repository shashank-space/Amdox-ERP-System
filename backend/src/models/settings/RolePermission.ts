import mongoose, { Schema, Document } from "mongoose";

export interface IRolePermission extends Document {
  roleId: Schema.Types.ObjectId;
  permissionId: Schema.Types.ObjectId;
}

const RolePermissionSchema = new Schema<IRolePermission>(
  {
    roleId: {
      type: Schema.Types.ObjectId,
      ref: "Role",
      required: true,
    },

    permissionId: {
      type: Schema.Types.ObjectId,
      ref: "Permission",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default (mongoose.models.RolePermission as mongoose.Model<IRolePermission>) ||
  mongoose.model<IRolePermission>("RolePermission", RolePermissionSchema);