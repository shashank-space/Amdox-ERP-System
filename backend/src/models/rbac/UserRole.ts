import mongoose, { Schema } from "mongoose";

const UserRoleSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    roleId: {
      type: Schema.Types.ObjectId,
      ref: "Role",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.UserRole ||
       mongoose.model("UserRole", UserRoleSchema);