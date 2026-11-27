import mongoose, { Schema } from "mongoose";

const PurchaseOrderSchema = new Schema(
  {
    poNumber: {
      type: String,
      required: true,
      unique: true,
    },

    vendorId: {
      type: Schema.Types.ObjectId,
      ref: "Vendor",
      required: true,
    },

    orderDate: {
      type: Date,
      default: Date.now,
    },

    expectedDeliveryDate: Date,

    totalAmount: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: [
        "DRAFT",
        "APPROVED",
        "RECEIVED",
        "CANCELLED",
      ],
      default: "DRAFT",
    },

    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "PurchaseOrder",
  PurchaseOrderSchema
);