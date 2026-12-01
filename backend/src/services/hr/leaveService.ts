
import leaveRepository from "../../repositories/hr/leaveRepository";

class LeaveService {
  async getAllLeaves(tenantId: string) {
    return leaveRepository.findAllByTenant(tenantId);
  }

  async applyLeave(data: any, tenantId: string) {
    const { employeeId, leaveType, startDate, endDate, reason } = data;

    if (!employeeId || !leaveType || !startDate || !endDate || !reason?.trim()) {
      throw new Error("All leave application fields are required");
    }

    const allowedTypes = [
      "Casual",
      "Sick",
      "Paid",
      "Unpaid",
      "Maternity",
      "Paternity",
    ];

    if (!allowedTypes.includes(leaveType)) {
      throw new Error("Invalid leave type");
    }

    return leaveRepository.createForTenant(
      { employeeId, leaveType, startDate, endDate, reason },
      tenantId
    );
  }

  async approveLeave(id: string, tenantId: string, approvedBy?: string) {
    const leave = await leaveRepository.updateStatus(
      id,
      tenantId,
      "APPROVED",
      approvedBy
    );

    if (!leave) {
      throw new Error("Leave record not found");
    }

    return leave;
  }

  async rejectLeave(id: string, tenantId: string, approvedBy?: string) {
    const leave = await leaveRepository.updateStatus(
      id,
      tenantId,
      "REJECTED",
      approvedBy
    );

    if (!leave) {
      throw new Error("Leave record not found");
    }

    return leave;
  }
}

export default new LeaveService();
