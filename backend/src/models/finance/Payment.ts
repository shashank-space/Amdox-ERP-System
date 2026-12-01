import mongoose, { Schema } from "mongoose";

const PaymentSchema = new Schema(
  {
    paymentNumber: {
      type: String,
      required: true,
      unique: true,
    },

    vendorName: {
      type: String,
      trim: true,
    },

    invoiceNumber: {
      type: String,
      trim: true,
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

    dueDate: {
      type: Date,
    },

    status: {
      type: String,
      enum: ["Pending", "Paid", "Overdue", "Approved"],
      default: "Pending",
    },

    paymentMethod: {
      type: String,
      enum: ["CASH", "BANK_TRANSFER", "CARD"],
      default: "BANK_TRANSFER",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Payment ||
  mongoose.model("Payment", PaymentSchema);
