import mongoose, { Schema } from "mongoose";

const PaymentRunSchema = new Schema(
  {
    batchNo: {
      type: String,
      required: true,
      unique: true,
    },

    paymentDate: {
      type: Date,
      default: Date.now,
    },

    totalPayments: {
      type: Number,
      default: 0,
    },

    totalAmount: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["Pending", "Processing", "Completed"],
      default: "Completed",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.PaymentRun ||
  mongoose.model("PaymentRun", PaymentRunSchema);
