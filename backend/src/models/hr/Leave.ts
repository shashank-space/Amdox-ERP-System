
import mongoose, { Schema } from "mongoose";

const LeaveSchema = new Schema(
  {
    employeeId: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
      index: true,
    },

    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
      index: true,
    },

    leaveType: {
      type: String,
      enum: [
        "Casual",
        "Sick",
        "Paid",
        "Unpaid",
        "Maternity",
        "Paternity",
      ],
      required: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    reason: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED"],
      default: "PENDING",
      index: true,
    },

    approvedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

LeaveSchema.index({ tenantId: 1, employeeId: 1 });
LeaveSchema.index({ tenantId: 1, status: 1 });

export default mongoose.models.Leave ||
  mongoose.model("Leave", LeaveSchema);
