import mongoose, { Schema } from "mongoose";

const PayslipSchema = new Schema(
  {
    payrollId: {
      type: Schema.Types.ObjectId,
      ref: "Payroll",
    },

    generatedAt: {
      type: Date,
      default: Date.now,
    },

    fileUrl: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Payslip",
  PayslipSchema
);