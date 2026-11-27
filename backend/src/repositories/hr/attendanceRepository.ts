import Attendance from "../../models/hr/Attendance";
import { BaseRepository } from "../baseRepository";

class AttendanceRepository extends BaseRepository<any> {
  constructor() {
    super(Attendance);
  }

  async findByEmployee(employeeId: string) {
    return Attendance.find({ employeeId });
  }

  async findByDate(date: Date) {
    return Attendance.find({
      attendanceDate: date,
    });
  }
}

export default new AttendanceRepository();