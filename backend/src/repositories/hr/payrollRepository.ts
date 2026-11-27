import Payroll from "../../models/hr/Payroll";
import { BaseRepository } from "../baseRepository";

class PayrollRepository extends BaseRepository<any> {
  constructor() {
    super(Payroll);
  }

  async findByEmployee(employeeId: string) {
    return Payroll.find({ employeeId });
  }

  async findByMonth(
    month: number,
    year: number
  ) {
    return Payroll.find({
      month,
      year,
    });
  }
}

export default new PayrollRepository();