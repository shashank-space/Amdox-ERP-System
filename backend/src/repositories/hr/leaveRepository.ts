
import mongoose from "mongoose";
import Leave from "../../models/hr/Leave";
import Employee from "../../models/hr/Employee";

class LeaveRepository {
  // Get leave records belonging to the authenticated tenant.
  async findAllByTenant(tenantId: string) {
    return Leave.find({ tenantId })
      .populate("employeeId", "firstName lastName employeeCode email")
      .populate("approvedBy", "name email")
      .sort({ createdAt: -1 });
  }

  // Create leave only when the employee belongs to the same tenant.
  async createForTenant(
    data: {
      employeeId: string;
      leaveType: string;
      startDate: Date | string;
      endDate: Date | string;
      reason: string;
    },
    tenantId: string
  ) {
    if (!mongoose.Types.ObjectId.isValid(data.employeeId)) {
      throw new Error("Invalid employee ID");
    }

    const employee = await Employee.findOne({
      _id: data.employeeId,
      tenantId,
    });

    if (!employee) {
      throw new Error("Employee not found in your organization");
    }

    const startDate = new Date(data.startDate);
    const endDate = new Date(data.endDate);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      endDate < startDate
    ) {
      throw new Error("Please provide valid leave dates");
    }

    return Leave.create({
      employeeId: employee._id,
      tenantId,
      leaveType: data.leaveType,
      startDate,
      endDate,
      reason: data.reason,
      status: "PENDING",
    });
  }

  // Update leave status without allowing cross-tenant access.
  async updateStatus(
    id: string,
    tenantId: string,
    status: "APPROVED" | "REJECTED",
    approvedBy?: string
  ) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error("Invalid leave ID");
    }

    const update: Record<string, unknown> = { status };

    if (approvedBy && mongoose.Types.ObjectId.isValid(approvedBy)) {
      update.approvedBy = approvedBy;
    }

    return Leave.findOneAndUpdate(
      { _id: id, tenantId },
      { $set: update },
      { new: true, runValidators: true }
    )
      .populate("employeeId", "firstName lastName employeeCode")
      .populate("approvedBy", "name email");
  }
}

export default new LeaveRepository();
