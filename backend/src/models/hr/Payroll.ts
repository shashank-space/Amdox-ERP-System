import mongoose, { Schema } from "mongoose";

const PayrollSchema = new Schema(
  {
    employeeId: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
    },

    month: Number,

    year: Number,

    basicSalary: Number,

    allowances: Number,

    deductions: Number,

    netSalary: Number,

    status: {
      type: String,
      enum: [
        "DRAFT",
        "PROCESSED",
        "PAID",
      ],
      default: "DRAFT",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Payroll",
  PayrollSchema
);