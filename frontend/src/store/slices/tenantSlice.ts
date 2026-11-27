import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import api from "../../services/api";

import type { RootState } from "../store";

interface Tenant {
  _id: string;

  name: string;

  companyEmail: string;

  phone?: string;

  address?: string;

  logo?: string;

  isActive: boolean;

  createdAt: string;

  updatedAt: string;
}

interface TenantState {
  tenant: Tenant | null;

  loading: boolean;

  error: string | null;
}

const initialState: TenantState = {
  tenant: null,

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
};

export const fetchTenant = createAsyncThunk<
  Tenant,
  void,
  {
    rejectValue: string;
  }
>(
  "tenant/fetch",

  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get<Tenant>(
        "/tenant/profile"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to fetch tenant")
      );
    }
  }
);

export const updateTenant = createAsyncThunk<
  Tenant,
  Partial<Tenant>,
  {
    rejectValue: string;
  }
>(
  "tenant/update",

  async (tenantData, { rejectWithValue }) => {
    try {
      const response = await api.put<Tenant>(
        "/tenant/profile",
        tenantData
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to update tenant")
      );
    }
  }
);

const tenantSlice = createSlice({
  name: "tenant",

  initialState,

  reducers: {
    clearTenant(state) {
      state.tenant = null;
    },

    clearTenantError(state) {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchTenant.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchTenant.fulfilled, (state, action) => {
        state.loading = false;
        state.tenant = action.payload;
      })

      .addCase(fetchTenant.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ?? "Failed to fetch tenant";
      })

      .addCase(updateTenant.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(updateTenant.fulfilled, (state, action) => {
        state.loading = false;
        state.tenant = action.payload;
      })

      .addCase(updateTenant.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ?? "Failed to update tenant";
      });
  },
});

export const {
  clearTenant,
  clearTenantError,
} = tenantSlice.actions;

export const selectTenant = (
  state: RootState
) => state.tenant.tenant;

export const selectTenantLoading = (
  state: RootState
) => state.tenant.loading;

export const selectTenantError = (
  state: RootState
) => state.tenant.error;

export default tenantSlice.reducer;