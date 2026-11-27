import mongoose, { Schema } from "mongoose";

const RolePermissionSchema = new Schema(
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

export default mongoose.models.RolePermission ||
  mongoose.model(
    "RolePermission",
    RolePermissionSchema
  );