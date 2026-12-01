import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import api from "../../services/api";

import type {
  Employee,
  Department,
  Attendance,
  Leave,
  Payroll,
} from "../../types";

import type { RootState } from "../store";

interface HRState {
  employees: Employee[];
  departments: Department[];
  attendance: Attendance[];
  leaves: Leave[];
  payrolls: Payroll[];
  loading: boolean;
  error: string | null;
}

const initialState: HRState = {
  employees: [],
  departments: [],
  attendance: [],
  leaves: [],
  payrolls: [],
  loading: false,
  error: null,
};

const unwrapData = <T>(payload: unknown, fallback: T): T => {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "data" in payload &&
    (payload as { data?: unknown }).data !== undefined
  ) {
    return (payload as { data: T }).data;
  }
  return (payload as T) ?? fallback;
};

const unwrapList = <T>(payload: unknown): T[] => {
  const unwrapped = unwrapData<unknown>(payload, []);
  return Array.isArray(unwrapped) ? (unwrapped as T[]) : [];
};

const getErrorMessage = (error: unknown, fallback: string): string => {
  if (typeof error === "object" && error !== null && "response" in error) {
    const response = (error as { response?: unknown }).response;
    if (typeof response === "object" && response !== null && "data" in response) {
      const data = (response as { data?: unknown }).data;
      if (typeof data === "object" && data !== null && "message" in data) {
        const message = (data as { message?: unknown }).message;
        if (typeof message === "string") {
          return message;
        }
      }
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};

export const fetchEmployees = createAsyncThunk<
  Employee[],
  void,
  { rejectValue: string }
>("hr/fetchEmployees", async (_, { rejectWithValue }) => {
  try {
    const response = await api.get("/hr/employees");
    return unwrapList<Employee>(response.data);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to fetch employees"));
  }
});

export const createEmployee = createAsyncThunk<
  Employee,
  Partial<Employee>,
  { rejectValue: string }
>("hr/createEmployee", async (employee, { rejectWithValue }) => {
  try {
    const response = await api.post("/hr/employees", employee);
    return unwrapData<Employee>(response.data, response.data as Employee);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to create employee"));
  }
});

export const updateEmployee = createAsyncThunk<
  Employee,
  { id: string; data: Partial<Employee> },
  { rejectValue: string }
>("hr/updateEmployee", async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await api.put(`/hr/employees/${id}`, data);
    return unwrapData<Employee>(response.data, response.data as Employee);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to update employee"));
  }
});

export const deleteEmployee = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("hr/deleteEmployee", async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/hr/employees/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to delete employee"));
  }
});

export const fetchDepartments = createAsyncThunk<
  Department[],
  void,
  { rejectValue: string }
>("hr/fetchDepartments", async () => {
  try {
    const response = await api.get("/hr/departments");
    return unwrapList<Department>(response.data);
  } catch {
    return [];
  }
});

export const fetchAttendance = createAsyncThunk<
  Attendance[],
  void,
  { rejectValue: string }
>("hr/fetchAttendance", async (_, { rejectWithValue }) => {
  try {
    const response = await api.get("/hr/attendance");
    return unwrapList<Attendance>(response.data);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to fetch attendance"));
  }
});

export const markAttendanceRecord = createAsyncThunk<
  Attendance,
  {
    employeeId: string;
    date: string;
    checkIn?: string;
    checkOut?: string;
    status?: string;
  },
  { rejectValue: string }
>("hr/markAttendanceRecord", async (payload, { rejectWithValue }) => {
  try {
    const response = await api.post("/hr/attendance", {
      ...payload,
      attendanceDate: payload.date,
    });
    return unwrapData<Attendance>(response.data, response.data as Attendance);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to mark attendance"));
  }
});

export const fetchLeaves = createAsyncThunk<
  Leave[],
  void,
  { rejectValue: string }
>("hr/fetchLeaves", async (_, { rejectWithValue }) => {
  try {
    const response = await api.get("/hr/leaves");
    return unwrapList<Leave>(response.data);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to fetch leaves"));
  }
});

export const applyLeaveRequest = createAsyncThunk<
  Leave,
  {
    employeeId: string;
    leaveType: string;
    startDate: string;
    endDate: string;
    reason: string;
  },
  { rejectValue: string }
>("hr/applyLeaveRequest", async (payload, { rejectWithValue }) => {
  try {
    const response = await api.post("/hr/leaves", payload);
    return unwrapData<Leave>(response.data, response.data as Leave);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to apply for leave"));
  }
});

export const approveLeaveRequest = createAsyncThunk<
  Leave,
  string,
  { rejectValue: string }
>("hr/approveLeaveRequest", async (id, { rejectWithValue }) => {
  try {
    const response = await api.patch(`/hr/leaves/${id}/approve`);
    return unwrapData<Leave>(response.data, response.data as Leave);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to approve leave"));
  }
});

export const rejectLeaveRequest = createAsyncThunk<
  Leave,
  string,
  { rejectValue: string }
>("hr/rejectLeaveRequest", async (id, { rejectWithValue }) => {
  try {
    const response = await api.patch(`/hr/leaves/${id}/reject`);
    return unwrapData<Leave>(response.data, response.data as Leave);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to reject leave"));
  }
});

export const fetchPayrolls = createAsyncThunk<
  Payroll[],
  void,
  { rejectValue: string }
>("hr/fetchPayrolls", async (_, { rejectWithValue }) => {
  try {
    const response = await api.get("/hr/payroll");
    return unwrapList<Payroll>(response.data);
  } catch (error) {
    // Graceful fallback if deployed backend only has /hr/payroll/calculate
    const status = (error as { response?: { status?: number } })?.response?.status;
    if (status === 404) {
      return [];
    }
    return rejectWithValue(getErrorMessage(error, "Failed to fetch payroll"));
  }
});

export const processPayrollRecord = createAsyncThunk<
  Payroll,
  {
    employeeId: string;
    month: number;
    year: number;
    basicSalary: number;
    allowances: number;
    deductions: number;
    bonus?: number;
    tax?: number;
    status?: string;
  },
  { rejectValue: string }
>("hr/processPayrollRecord", async (payload, { rejectWithValue }) => {
  try {
    const response = await api.post("/hr/payroll", payload);
    return unwrapData<Payroll>(response.data, response.data as Payroll);
  } catch (error) {
    const status = (error as { response?: { status?: number } })?.response?.status;
    if (status === 404) {
      const calcRes = await api.post("/hr/payroll/calculate", {
        basicSalary: payload.basicSalary,
        allowances: payload.allowances + (payload.bonus ?? 0),
        deductions: payload.deductions + (payload.tax ?? 0),
      });
      const netSalary = Number(calcRes.data?.netSalary ?? 0);
      return {
        _id: String(Date.now()),
        employeeId: payload.employeeId,
        month: payload.month,
        year: payload.year,
        basicSalary: payload.basicSalary,
        allowances: payload.allowances,
        deductions: payload.deductions,
        bonus: payload.bonus ?? 0,
        tax: payload.tax ?? 0,
        netSalary,
        status: (payload.status as "Pending" | "Processed" | "Paid") || "Processed",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }
    return rejectWithValue(getErrorMessage(error, "Failed to process payroll"));
  }
});

export const updatePayrollStatus = createAsyncThunk<
  Payroll,
  { id: string; status: string },
  { rejectValue: string }
>("hr/updatePayrollStatus", async ({ id, status }, { rejectWithValue }) => {
  try {
    const response = await api.patch(`/hr/payroll/${id}/status`, { status });
    return unwrapData<Payroll>(response.data, response.data as Payroll);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to update payroll"));
  }
});

const hrSlice = createSlice({
  name: "hr",
  initialState,
  reducers: {
    clearHrError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.employees = action.payload;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch employees";
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.employees.push(action.payload);
      })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        const index = state.employees.findIndex(
          (employee) => employee._id === action.payload._id
        );
        if (index !== -1) {
          state.employees[index] = action.payload;
        }
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.employees = state.employees.filter(
          (employee) => employee._id !== action.payload
        );
      })
      .addCase(fetchDepartments.fulfilled, (state, action) => {
        state.departments = action.payload;
      })
      .addCase(fetchAttendance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAttendance.fulfilled, (state, action) => {
        state.loading = false;
        state.attendance = action.payload;
      })
      .addCase(fetchAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch attendance";
      })
      .addCase(markAttendanceRecord.fulfilled, (state, action) => {
        state.attendance.unshift(action.payload);
      })
      .addCase(fetchLeaves.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLeaves.fulfilled, (state, action) => {
        state.loading = false;
        state.leaves = action.payload;
      })
      .addCase(fetchLeaves.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch leaves";
      })
      .addCase(applyLeaveRequest.fulfilled, (state, action) => {
        state.leaves.unshift(action.payload);
      })
      .addCase(approveLeaveRequest.fulfilled, (state, action) => {
        const idx = state.leaves.findIndex((l) => l._id === action.payload._id);
        if (idx !== -1) state.leaves[idx] = action.payload;
      })
      .addCase(rejectLeaveRequest.fulfilled, (state, action) => {
        const idx = state.leaves.findIndex((l) => l._id === action.payload._id);
        if (idx !== -1) state.leaves[idx] = action.payload;
      })
      .addCase(fetchPayrolls.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPayrolls.fulfilled, (state, action) => {
        state.loading = false;
        state.payrolls = action.payload;
      })
      .addCase(fetchPayrolls.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch payroll";
      })
      .addCase(processPayrollRecord.fulfilled, (state, action) => {
        state.payrolls.unshift(action.payload);
      })
      .addCase(updatePayrollStatus.fulfilled, (state, action) => {
        const idx = state.payrolls.findIndex((p) => p._id === action.payload._id);
        if (idx !== -1) state.payrolls[idx] = action.payload;
      });
  },
});

export const { clearHrError } = hrSlice.actions;

export const selectEmployees = (state: RootState) => state.hr.employees;
export const selectDepartments = (state: RootState) => state.hr.departments;
export const selectAttendance = (state: RootState) => state.hr.attendance;
export const selectLeaves = (state: RootState) => state.hr.leaves;
export const selectPayrolls = (state: RootState) => state.hr.payrolls;

export default hrSlice.reducer;
