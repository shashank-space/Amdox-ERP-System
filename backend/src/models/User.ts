import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema(
  {
    firstName: String,
    lastName: String,

    email: {
      type: String,
      required: true,
      unique: true
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      default: "employee"
    },

    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant"
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("User", UserSchema);