import mongoose, { Schema } from "mongoose";

const JournalEntrySchema = new Schema(
  {
    entryNumber: {
      type: String,
      required: true,
      unique: true,
    },

    date: {
      type: Date,
      required: true,
    },

    description: String,

    debitAccount: {
      type: Schema.Types.ObjectId,
      ref: "ChartOfAccounts",
    },

    creditAccount: {
      type: Schema.Types.ObjectId,
      ref: "ChartOfAccounts",
    },

    amount: {
      type: Number,
      required: true,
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
  "JournalEntry",
  JournalEntrySchema
);