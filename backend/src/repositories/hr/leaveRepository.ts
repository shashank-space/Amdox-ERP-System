import Leave from "../../models/hr/Leave";
import { BaseRepository } from "../baseRepository";

class LeaveRepository extends BaseRepository<any> {
  constructor() {
    super(Leave);
  }

  async findByEmployee(employeeId: string) {
    return Leave.find({ employeeId });
  }

  async findPendingLeaves() {
    return Leave.find({
      status: "PENDING",
    });
  }
}

export default new LeaveRepository();