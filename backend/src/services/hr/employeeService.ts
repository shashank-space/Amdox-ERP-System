import employeeRepository from "../../repositories/hr/employeeRepository";

interface EmployeeData {
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  department?: string;
  designation?: string;
  joiningDate: string | Date;
  basicSalary?: number;
  status?:
    | "ACTIVE"
    | "INACTIVE"
    | "TERMINATED";
}

class EmployeeService {
  // ==================================================
  // GET ALL
  // ==================================================

  async getAllEmployees(
    tenantId: string
  ) {
    return employeeRepository.findAll(
      tenantId
    );
  }

  // ==================================================
  // GET BY ID
  // ==================================================

  async getEmployeeById(
    id: string,
    tenantId: string
  ) {
    return employeeRepository.findById(
      id,
      tenantId
    );
  }

  // ==================================================
  // FIND BY EMPLOYEE CODE
  // ==================================================

  async findByEmployeeCode(
    employeeCode: string,
    tenantId: string
  ) {
    return employeeRepository.findByEmployeeCode(
      employeeCode,
      tenantId
    );
  }

  // ==================================================
  // FIND BY EMAIL
  // ==================================================

  async findByEmail(
    email: string,
    tenantId: string
  ) {
    return employeeRepository.findByEmail(
      email,
      tenantId
    );
  }

  // ==================================================
  // CREATE
  // ==================================================

  async createEmployee(
    data: EmployeeData,
    tenantId: string
  ) {
    const employeeData = {
      ...data,
      tenantId,
    };

    return employeeRepository.create(
      employeeData
    );
  }

  // ==================================================
  // UPDATE
  // ==================================================

  async updateEmployee(
    id: string,
    tenantId: string,
    data: Partial<EmployeeData>
  ) {
    return employeeRepository.update(
      id,
      tenantId,
      data
    );
  }

  // ==================================================
  // DELETE
  // ==================================================

  async deleteEmployee(
    id: string,
    tenantId: string
  ) {
    return employeeRepository.delete(
      id,
      tenantId
    );
  }
}

export default new EmployeeService();