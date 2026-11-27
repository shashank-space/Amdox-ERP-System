import mongoose, { Schema } from "mongoose";

const TenantSchema = new Schema(
  {
    companyName: {
      type: String,
      required: true
    },

    companyCode: {
      type: String,
      unique: true
    },

    status: {
      type: String,
      default: "active"
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Tenant", TenantSchema);