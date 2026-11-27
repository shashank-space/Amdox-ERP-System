import mongoose, { Schema } from "mongoose";

const PaymentSchema = new Schema(
  {
    paymentNumber: {
      type: String,
      required: true,
      unique: true,
    },

    invoiceId: {
      type: Schema.Types.ObjectId,
      ref: "Invoice",
    },

    amount: {
      type: Number,
      required: true,
    },

    paymentDate: {
      type: Date,
      default: Date.now,
    },

    paymentMethod: {
      type: String,
      enum: [
        "CASH",
        "BANK_TRANSFER",
        "CARD",
      ],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Payment",
  PaymentSchema
);