import mongoose, { Schema } from "mongoose";

const ForecastSchema = new Schema(
  {
    sku: {
      type: String,
      required: true,
    },

    forecastDate: {
      type: Date,
      default: Date.now,
    },

    predictedDemand: {
      type: Number,
      required: true,
    },

    confidenceScore: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Forecast",
  ForecastSchema
);