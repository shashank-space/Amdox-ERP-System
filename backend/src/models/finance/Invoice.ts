import mongoose, { Schema } from "mongoose";

const InvoiceSchema = new Schema(
  {
    invoiceNumber: {
      type: String,
      required: true,
      unique: true,
    },

    customerName: {
      type: String,
      required: true,
    },

    invoiceDate: Date,

    dueDate: Date,

    totalAmount: Number,

    paidAmount: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: [
        "DRAFT",
        "SENT",
        "PAID",
        "OVERDUE",
      ],
      default: "DRAFT",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Invoice",
  InvoiceSchema
);