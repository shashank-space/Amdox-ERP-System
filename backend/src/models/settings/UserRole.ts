import { Schema, model, Document, Types } from "mongoose";

export interface IUserRole extends Document {
  user: Types.ObjectId;
  role: Types.ObjectId;
  tenant: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const userRoleSchema = new Schema<IUserRole>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    role: {
      type: Schema.Types.ObjectId,
      ref: "Role",
      required: true,
    },

    tenant: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

userRoleSchema.index(
  {
    user: 1,
    role: 1,
    tenant: 1,
  },
  {
    unique: true,
  }
);

export default model<IUserRole>("UserRole", userRoleSchema);