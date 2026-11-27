import employeeRepository from "../../repositories/hr/employeeRepository";

class EmployeeService {
  async getAllEmployees() {
    return employeeRepository.findAll();
  }

  async getEmployeeById(id: string) {
    return employeeRepository.findById(id);
  }

  async createEmployee(data: any) {
    return employeeRepository.create(data);
  }

  async updateEmployee(
    id: string,
    data: any
  ) {
    return employeeRepository.update(
      id,
      data
    );
  }

  async deleteEmployee(id: string) {
    return employeeRepository.delete(id);
  }
}

export default new EmployeeService();