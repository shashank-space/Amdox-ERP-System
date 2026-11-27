import mongoose, { Schema } from "mongoose";

const CurrencySchema = new Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
    },

    symbol: String,

    exchangeRate: {
      type: Number,
      default: 1,
    },

    isBaseCurrency: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Currency",
  CurrencySchema
);