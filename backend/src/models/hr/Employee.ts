import mongoose, { Schema } from "mongoose";

const EmployeeSchema = new Schema(
  {
    employeeCode: {
      type: String,
      required: true,
      unique: true,
    },

    firstName: {
      type: String,
      required: true,
    },

    lastName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    phone: String,

    department: String,

    designation: String,

    joiningDate: {
      type: Date,
      required: true,
    },

    basicSalary: {
      type: Number,
      default: 0,
    },

    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
    },

    status: {
      type: String,
      enum: [
        "ACTIVE",
        "INACTIVE",
        "TERMINATED",
      ],
      default: "ACTIVE",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Employee",
  EmployeeSchema
);