import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import api from "../../services/api";

import type {
  Inventory,
  Vendor,
  PurchaseOrder,
  GoodsReceipt,
  Forecast,
  SupplyChainDashboard,
} from "../../types";

import type { RootState } from "../store";

interface SupplyChainState {
  inventory: Inventory[];

  vendors: Vendor[];

  purchaseOrders: PurchaseOrder[];

  goodsReceipts: GoodsReceipt[];

  forecasts: Forecast[];

  dashboard: SupplyChainDashboard | null;

  loading: boolean;

  error: string | null;
}

const initialState: SupplyChainState = {
  inventory: [],

  vendors: [],

  purchaseOrders: [],

  goodsReceipts: [],

  forecasts: [],

  dashboard: null,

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

export const fetchInventory = createAsyncThunk<
  Inventory[],
  void,
  { rejectValue: string }
>(
  "supplyChain/fetchInventory",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(
        "/supply-chain/inventory"
      );

      const responseData = response.data;

      const inventory = Array.isArray(responseData)
        ? responseData
        : Array.isArray(responseData?.data)
        ? responseData.data
        : [];

      return inventory;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch inventory"
        )
      );
    }
  }
);

export const fetchVendors = createAsyncThunk<
  Vendor[],
  void,
  { rejectValue: string }
>(
  "supplyChain/fetchVendors",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get<Vendor[]>(
        "/supply-chain/vendors"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch vendors"
        )
      );
    }
  }
);

export const fetchPurchaseOrders =
  createAsyncThunk<
    PurchaseOrder[],
    void,
    { rejectValue: string }
  >(
    "supplyChain/fetchPurchaseOrders",
    async (_, { rejectWithValue }) => {
      try {
        const response =
          await api.get<PurchaseOrder[]>(
            "/supply-chain/purchase-orders"
          );

        return response.data;
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Failed to fetch purchase orders"
          )
        );
      }
    }
  );

export const fetchGoodsReceipts =
  createAsyncThunk<
    GoodsReceipt[],
    void,
    { rejectValue: string }
  >(
    "supplyChain/fetchGoodsReceipts",
    async (_, { rejectWithValue }) => {
      try {
        const response =
          await api.get<GoodsReceipt[]>(
            "/supply-chain/goods-receipts"
          );

        return response.data;
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Failed to fetch goods receipts"
          )
        );
      }
    }
  );

export const fetchForecasts = createAsyncThunk<
  Forecast[],
  void,
  { rejectValue: string }
>(
  "supplyChain/fetchForecasts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get<Forecast[]>(
        "/supply-chain/forecasts"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch forecasts"
        )
      );
    }
  }
);

export const fetchSupplyChainDashboard =
  createAsyncThunk<
    SupplyChainDashboard,
    void,
    { rejectValue: string }
  >(
    "supplyChain/fetchDashboard",
    async (_, { rejectWithValue }) => {
      try {
        const response =
          await api.get<SupplyChainDashboard>(
            "/supply-chain/dashboard"
          );

        return response.data;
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

const supplyChainSlice = createSlice({
  name: "supplyChain",

  initialState,

  reducers: {
    clearSupplyChainError(state) {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchInventory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchInventory.fulfilled, (state, action) => {
        state.loading = false;
        state.inventory = action.payload;
      })

      .addCase(fetchInventory.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ?? "Failed to fetch inventory";
      })

      .addCase(fetchVendors.fulfilled, (state, action) => {
        state.vendors = action.payload;
      })

      .addCase(fetchPurchaseOrders.fulfilled, (state, action) => {
        state.purchaseOrders = action.payload;
      })

      .addCase(fetchGoodsReceipts.fulfilled, (state, action) => {
        state.goodsReceipts = action.payload;
      })

      .addCase(fetchForecasts.fulfilled, (state, action) => {
        state.forecasts = action.payload;
      })

      .addCase(fetchSupplyChainDashboard.fulfilled, (state, action) => {
        state.dashboard = action.payload;
      });
  },
});

export const {
  clearSupplyChainError,
} = supplyChainSlice.actions;

export const selectInventory = (
  state: RootState
) => state.supplyChain.inventory;

export const selectVendors = (
  state: RootState
) => state.supplyChain.vendors;

export const selectPurchaseOrders = (
  state: RootState
) => state.supplyChain.purchaseOrders;

export const selectGoodsReceipts = (
  state: RootState
) => state.supplyChain.goodsReceipts;

export const selectForecasts = (
  state: RootState
) => state.supplyChain.forecasts;

export const selectSupplyChainDashboard = (
  state: RootState
) => state.supplyChain.dashboard;

export default supplyChainSlice.reducer;