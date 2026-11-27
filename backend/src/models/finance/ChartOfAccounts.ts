import mongoose, { Schema } from "mongoose";

const ChartOfAccountsSchema = new Schema(
  {
    accountCode: {
      type: String,
      required: true,
      unique: true,
    },

    accountName: {
      type: String,
      required: true,
    },

    accountType: {
      type: String,
      enum: [
        "ASSET",
        "LIABILITY",
        "EQUITY",
        "REVENUE",
        "EXPENSE",
      ],
      required: true,
    },

    parentAccount: {
      type: Schema.Types.ObjectId,
      ref: "ChartOfAccounts",
    },

    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "ChartOfAccounts",
  ChartOfAccountsSchema
);