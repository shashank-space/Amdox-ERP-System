export interface Department {
  _id: string;
  name: string;
  code: string;
  description?: string;

  managerId?: string;

  createdAt: string;
  updatedAt: string;
}

export interface Employee {
  _id: string;

  employeeId: string;

  firstName: string;
  lastName: string;

  email: string;
  phone?: string;

  departmentId: string;

  designation: string;

  joiningDate: string;

  salary: number;

  status: "active" | "inactive" | "terminated";

  tenantId: string;

  createdAt: string;
  updatedAt: string;
}

export interface Attendance {
  _id: string;

  employeeId: string;

  date: string;

  checkIn?: string;
  checkOut?: string;

  status:
    | "Present"
    | "Absent"
    | "Leave"
    | "Half Day"
    | "Work From Home";

  workingHours?: number;

  createdAt: string;
  updatedAt: string;
}

export interface Leave {
  _id: string;

  employeeId: string;

  type:
    | "Casual"
    | "Sick"
    | "Paid"
    | "Unpaid"
    | "Maternity"
    | "Paternity";

  startDate: string;
  endDate: string;

  reason: string;

  status:
    | "Pending"
    | "Approved"
    | "Rejected";

  approvedBy?: string;

  createdAt: string;
  updatedAt: string;
}

export interface Payroll {
  _id: string;

  employeeId: string;

  month: number;
  year: number;

  basicSalary: number;

  allowances: number;

  deductions: number;

  bonus: number;

  tax: number;

  netSalary: number;

  status:
    | "Pending"
    | "Processed"
    | "Paid";

  createdAt: string;
  updatedAt: string;
}

export interface HRDashboard {
  totalEmployees: number;
  activeEmployees: number;
  departments: number;
  presentToday: number;
  absentToday: number;
  pendingLeaves: number;
  payrollProcessed: number;
}