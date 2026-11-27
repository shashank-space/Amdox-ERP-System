import Employee from "../../models/hr/Employee";
import { BaseRepository } from "../baseRepository";

class EmployeeRepository extends BaseRepository<any> {
  constructor() {
    super(Employee);
  }

  async findByEmployeeCode(employeeCode: string) {
    return Employee.findOne({ employeeCode });
  }

  async findByDepartment(department: string) {
    return Employee.find({ department });
  }
}

export default new EmployeeRepository();