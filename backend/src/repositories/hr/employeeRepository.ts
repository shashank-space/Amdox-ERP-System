import Employee from "../../models/hr/Employee";

class EmployeeRepository {
  // ==================================================
  // GET ALL EMPLOYEES
  // ==================================================

  async findAll(tenantId: string) {
    return Employee.find({
      tenantId,
    }).sort({
      createdAt: -1,
    });
  }

  // ==================================================
  // GET EMPLOYEE BY ID
  // ==================================================

  async findById(
    id: string,
    tenantId: string
  ) {
    return Employee.findOne({
      _id: id,
      tenantId,
    });
  }

  // ==================================================
  // FIND BY EMPLOYEE CODE
  // ==================================================

  async findByEmployeeCode(
    employeeCode: string,
    tenantId: string
  ) {
    return Employee.findOne({
      employeeCode: employeeCode
        .trim(),
      tenantId,
    });
  }

  // ==================================================
  // FIND BY EMAIL
  // ==================================================

  async findByEmail(
    email: string,
    tenantId: string
  ) {
    return Employee.findOne({
      email: email
        .trim()
        .toLowerCase(),
      tenantId,
    });
  }

  // ==================================================
  // FIND BY DEPARTMENT
  // ==================================================

  async findByDepartment(
    department: string,
    tenantId: string
  ) {
    return Employee.find({
      department,
      tenantId,
    });
  }

  // ==================================================
  // CREATE
  // ==================================================

  async create(data: any) {
    return Employee.create(data);
  }

  // ==================================================
  // UPDATE
  // ==================================================

  async update(
    id: string,
    tenantId: string,
    data: any
  ) {
    return Employee.findOneAndUpdate(
      {
        _id: id,
        tenantId,
      },
      data,
      {
        new: true,
        runValidators: true,
      }
    );
  }

  // ==================================================
  // DELETE
  // ==================================================

  async delete(
    id: string,
    tenantId: string
  ) {
    return Employee.findOneAndDelete({
      _id: id,
      tenantId,
    });
  }
}

export default new EmployeeRepository();