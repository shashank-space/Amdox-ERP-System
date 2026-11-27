import attendanceRepository from "../../repositories/hr/attendanceRepository";

class AttendanceService {
  async getAllAttendance() {
    return attendanceRepository.findAll();
  }

  async markAttendance(data: any) {
    return attendanceRepository.create(data);
  }
}

export default new AttendanceService();