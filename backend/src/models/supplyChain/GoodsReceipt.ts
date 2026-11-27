import mongoose, { Schema } from "mongoose";

const GoodsReceiptSchema = new Schema(
  {
    receiptNumber: {
      type: String,
      required: true,
      unique: true,
    },

    poId: {
      type: Schema.Types.ObjectId,
      ref: "PurchaseOrder",
      required: true,
    },

    receivedDate: {
      type: Date,
      default: Date.now,
    },

    remarks: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "GoodsReceipt",
  GoodsReceiptSchema
);