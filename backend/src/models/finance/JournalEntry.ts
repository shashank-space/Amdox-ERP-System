import mongoose, { Schema } from "mongoose";

const JournalEntrySchema = new Schema(
  {
    entryNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    date: {
      type: Date,
      required: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    debitAmount: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },

    creditAmount: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },

    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.JournalEntry ||
  mongoose.model(
    "JournalEntry",
    JournalEntrySchema
  );