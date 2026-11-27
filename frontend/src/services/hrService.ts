import api from "./api";

export interface EmployeePayload {
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  department?: string;
  designation?: string;
  joiningDate: string;
  basicSalary?: number;
  status?: "ACTIVE" | "INACTIVE" | "TERMINATED";
}

// ==================================================
// GET EMPLOYEES
// ==================================================

export const getEmployees = () => {
  return api.get("/hr/employees");
};

// ==================================================
// GET EMPLOYEE
// ==================================================

export const getEmployee = (
  id: string
) => {
  return api.get(
    `/hr/employees/${id}`
  );
};

// ==================================================
// CREATE EMPLOYEE
// ==================================================

export const createEmployee = (
  data: EmployeePayload
) => {
  console.log(
    "CREATE EMPLOYEE PAYLOAD:",
    data
  );

  return api.post(
    "/hr/employees",
    data
  );
};

// ==================================================
// UPDATE EMPLOYEE
// ==================================================

export const updateEmployee = (
  id: string,
  data: Partial<EmployeePayload>
) => {
  return api.put(
    `/hr/employees/${id}`,
    data
  );
};

// ==================================================
// DELETE EMPLOYEE
// ==================================================

export const deleteEmployee = (
  id: string
) => {
  return api.delete(
    `/hr/employees/${id}`
  );
};