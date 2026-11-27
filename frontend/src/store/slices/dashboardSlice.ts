import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import type { RootState } from "../store";

import {
  createDashboard as createDashboardAPI,
  getDashboards,
  getDashboardById,
  updateDashboard as updateDashboardAPI,
  deleteDashboard as deleteDashboardAPI,
} from "../../services/dashboardService";


export interface Dashboard {
  _id: string;
  name: string;
  description?: string;
  isDefault: boolean;
  widgets: string[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}


interface DashboardState {
  dashboards: Dashboard[];
  selectedDashboard: Dashboard | null;
  loading: boolean;
  error: string | null;
}


const initialState: DashboardState = {
  dashboards: [],
  selectedDashboard: null,
  loading: false,
  error: null,
};


const getErrorMessage = (
  error: unknown,
  fallback: string
): string => {

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};


// GET ALL DASHBOARDS
export const fetchDashboards = createAsyncThunk<
  Dashboard[],
  void,
  { rejectValue: string }
>(
  "dashboard/fetchAll",

  async (_, { rejectWithValue }) => {

    try {

      const response = await getDashboards();

      console.log(
        "Dashboard API Response:",
        response.data
      );

      return response.data.data;

    } catch (error) {

      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch dashboards"
        )
      );

    }

  }
);


// GET DASHBOARD BY ID
export const fetchDashboardById =
createAsyncThunk<
  Dashboard,
  string,
  { rejectValue: string }
>(
  "dashboard/fetchById",

  async (id, { rejectWithValue }) => {

    try {

      const response =
        await getDashboardById(id);

      return response.data.data;

    } catch (error) {

      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch dashboard"
        )
      );

    }

  }
);


// CREATE DASHBOARD
export const createDashboard =
createAsyncThunk<
  Dashboard,
  unknown,
  { rejectValue: string }
>(
  "dashboard/create",

  async (data, { rejectWithValue }) => {

    try {

      const response =
        await createDashboardAPI(data);

      return response.data.data;

    } catch (error) {

      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to create dashboard"
        )
      );

    }

  }
);


// UPDATE DASHBOARD
export const updateDashboard =
createAsyncThunk<
  Dashboard,
  {
    id: string;
    data: unknown;
  },
  { rejectValue: string }
>(
  "dashboard/update",

  async (
    {
      id,
      data
    },
    {
      rejectWithValue
    }
  ) => {

    try {

      const response =
        await updateDashboardAPI(
          id,
          data
        );

      return response.data.data;

    } catch (error) {

      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to update dashboard"
        )
      );

    }

  }
);


// DELETE DASHBOARD
export const deleteDashboard =
createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>(
  "dashboard/delete",

  async (
    id,
    {
      rejectWithValue
    }
  ) => {

    try {

      await deleteDashboardAPI(id);

      return id;

    } catch (error) {

      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to delete dashboard"
        )
      );

    }

  }
);



const dashboardSlice = createSlice({

  name: "dashboard",

  initialState,

  reducers: {

    clearDashboardError(state) {
      state.error = null;
    },

  },


  extraReducers: (builder) => {

    builder

    .addCase(
      fetchDashboards.pending,
      (state) => {
        state.loading = true;
        state.error = null;
      }
    )


    .addCase(
      fetchDashboards.fulfilled,
      (state, action) => {

        state.loading = false;

        state.dashboards =
          action.payload;

      }
    )


    .addCase(
      fetchDashboards.rejected,
      (state, action) => {

        state.loading = false;

        state.error =
          action.payload ?? null;

      }
    )


    .addCase(
      fetchDashboardById.fulfilled,
      (state, action) => {

        state.selectedDashboard =
          action.payload;

      }
    )


    .addCase(
      createDashboard.fulfilled,
      (state, action) => {

        state.dashboards.push(
          action.payload
        );

      }
    )


    .addCase(
      updateDashboard.fulfilled,
      (state, action) => {

        const index =
          state.dashboards.findIndex(
            item =>
              item._id === action.payload._id
          );


        if (index !== -1) {

          state.dashboards[index] =
            action.payload;

        }

      }
    )


    .addCase(
      deleteDashboard.fulfilled,
      (state, action) => {

        state.dashboards =
          state.dashboards.filter(
            item =>
              item._id !== action.payload
          );

      }
    );

  }

});


export const {
  clearDashboardError
} = dashboardSlice.actions;



export const selectDashboards =
(state: RootState) =>
state.dashboard.dashboards;


export const selectSelectedDashboard =
(state: RootState) =>
state.dashboard.selectedDashboard;


export const selectDashboardLoading =
(state: RootState) =>
state.dashboard.loading;



export default dashboardSlice.reducer;