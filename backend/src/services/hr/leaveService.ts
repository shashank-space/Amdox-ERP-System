import leaveRepository from "../../repositories/hr/leaveRepository";

class LeaveService {
  async getAllLeaves() {
    return leaveRepository.findAll();
  }

  async applyLeave(data: any) {
    return leaveRepository.create(data);
  }

  async approveLeave(id: string) {
    return leaveRepository.update(id, {
      status: "APPROVED",
    });
  }

  async rejectLeave(id: string) {
    return leaveRepository.update(id, {
      status: "REJECTED",
    });
  }
}

export default new LeaveService();