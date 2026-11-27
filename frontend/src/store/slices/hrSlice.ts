import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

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

const getErrorMessage = (
  error: unknown,
  fallback: string
): string => {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error
  ) {
    const response = (error as { response?: unknown }).response;

    if (
      typeof response === "object" &&
      response !== null &&
      "data" in response
    ) {
      const data = (response as { data?: unknown }).data;

      if (
        typeof data === "object" &&
        data !== null &&
        "message" in data
      ) {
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
}

export const fetchEmployees = createAsyncThunk<
  Employee[],
  void,
  {
    rejectValue: string;
  }
>(
  "hr/fetchEmployees",

  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get<Employee[]>(
        "/hr/employees"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch employees"
        )
      );
    }
  }
);

export const createEmployee = createAsyncThunk<
  Employee,
  Partial<Employee>,
  { rejectValue: string }
>(
  "hr/createEmployee",
  async (employee, { rejectWithValue }) => {
    try {
      const response = await api.post<Employee>(
        "/hr/employees",
        employee
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to create employee"
        )
      );
    }
  }
);

export const updateEmployee = createAsyncThunk<
  Employee,
  { id: string; data: Partial<Employee> },
  { rejectValue: string }
>(
  "hr/updateEmployee",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put<Employee>(
        `/hr/employees/${id}`,
        data
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to update employee"
        )
      );
    }
  }
);

export const deleteEmployee = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>(
  "hr/deleteEmployee",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/hr/employees/${id}`);

      return id;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to delete employee"
        )
      );
    }
  }
);

export const fetchDepartments = createAsyncThunk<
  Department[],
  void,
  {
    rejectValue: string;
  }
>(
  "hr/fetchDepartments",

  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get<Department[]>(
        "/hr/departments"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch departments"
        )
      );
    }
  }
);

export const fetchAttendance = createAsyncThunk<
  Attendance[],
  void,
  {
    rejectValue: string;
  }
>(
  "hr/fetchAttendance",

  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get<Attendance[]>(
        "/hr/attendance"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch attendance"
        )
      );
    }
  }
);

export const fetchLeaves = createAsyncThunk<
  Leave[],
  void,
  {
    rejectValue: string;
  }
>(
  "hr/fetchLeaves",

  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get<Leave[]>(
        "/hr/leaves"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch leaves"
        )
      );
    }
  }
);

export const fetchPayrolls = createAsyncThunk<
  Payroll[],
  void,
  {
    rejectValue: string;
  }
>(
  "hr/fetchPayrolls",

  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get<Payroll[]>(
        "/hr/payroll"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch payroll"
        )
      );
    }
  }
);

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

      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.employees = action.payload;
      })

      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ?? "Failed to fetch employees";
      })

      .addCase(fetchDepartments.fulfilled, (state, action) => {
        state.departments = action.payload;
      })

      .addCase(fetchAttendance.fulfilled, (state, action) => {
        state.attendance = action.payload;
      })

      .addCase(fetchLeaves.fulfilled, (state, action) => {
        state.leaves = action.payload;
      })

      .addCase(fetchPayrolls.fulfilled, (state, action) => {
        state.payrolls = action.payload;
      });
  },
});

export const {
  clearHrError,
} = hrSlice.actions;

export const selectEmployees = (
  state: RootState
) => state.hr.employees;

export const selectDepartments = (
  state: RootState
) => state.hr.departments;

export const selectAttendance = (
  state: RootState
) => state.hr.attendance;

export const selectLeaves = (
  state: RootState
) => state.hr.leaves;

export const selectPayrolls = (
  state: RootState
) => state.hr.payrolls;

export default hrSlice.reducer;