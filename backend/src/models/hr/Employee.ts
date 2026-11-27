import mongoose, { Schema } from "mongoose";

const EmployeeSchema = new Schema(
  {
    employeeCode: {
      type: String,
      required: true,
      trim: true,
    },

    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    department: {
      type: String,
      trim: true,
    },

    designation: {
      type: String,
      trim: true,
    },

    joiningDate: {
      type: Date,
      required: true,
    },

    basicSalary: {
      type: Number,
      default: 0,
      min: 0,
    },

    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: [
        "ACTIVE",
        "INACTIVE",
        "TERMINATED",
      ],
      default: "ACTIVE",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

/*
 * ==================================================
 * TENANT-SCOPED UNIQUE INDEXES
 * ==================================================
 *
 * Employee code must be unique inside a tenant.
 *
 * Example:
 *
 * Tenant A -> EMP-001 ✅
 * Tenant B -> EMP-001 ✅
 *
 * Same tenant:
 * EMP-001
 * EMP-001 ❌
 */
EmployeeSchema.index(
  {
    tenantId: 1,
    employeeCode: 1,
  },
  {
    unique: true,
    name: "tenant_employeeCode_unique",
  }
);

/*
 * Email must be unique inside a tenant.
 *
 * Tenant A:
 * abc@gmail.com ✅
 * abc@gmail.com ❌
 *
 * Tenant B:
 * abc@gmail.com ✅
 */
EmployeeSchema.index(
  {
    tenantId: 1,
    email: 1,
  },
  {
    unique: true,
    name: "tenant_employee_email_unique",
  }
);

export default
  mongoose.models.Employee ||
  mongoose.model(
    "Employee",
    EmployeeSchema
  );