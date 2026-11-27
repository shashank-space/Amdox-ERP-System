import mongoose, { Schema } from "mongoose";

const VendorSchema = new Schema(
  {
    vendorCode: {
      type: String,
      required: true,
      unique: true,
    },

    vendorName: {
      type: String,
      required: true,
    },

    email: String,

    phone: String,

    address: String,

    rating: {
      type: Number,
      default: 5,
    },

    status: {
      type: String,
      enum: [
        "ACTIVE",
        "INACTIVE",
      ],
      default: "ACTIVE",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Vendor",
  VendorSchema
);