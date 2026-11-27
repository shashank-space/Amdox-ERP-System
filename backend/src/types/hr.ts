export interface EmployeeDTO {
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  department?: string;
  designation?: string;
  joiningDate: Date;
  basicSalary?: number;
  status?: string;
}