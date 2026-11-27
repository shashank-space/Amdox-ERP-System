import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import {
  getGeneralLedger,
  createLedgerEntry as createLedgerEntryApi,
  updateLedgerEntry as updateLedgerEntryApi,
  deleteLedgerEntry as deleteLedgerEntryApi,
  getAPInvoices,
  getARInvoices,
  getPaymentRuns,
  getCurrencyRates,
} from "../../services/financeService";

import type {
  GeneralLedger,
  AccountsPayable,
  AccountsReceivable,
  PaymentRun,
  CurrencyRate,
  CreateLedgerEntryPayload,
  UpdateLedgerEntryPayload,
} from "../../types/finance";

import type { RootState } from "../store";

/* ===========================
   Finance State
=========================== */

interface FinanceState {
  ledgers: GeneralLedger[];

  accountsPayable: AccountsPayable[];

  accountsReceivable: AccountsReceivable[];

  paymentRuns: PaymentRun[];

  currencyRates: CurrencyRate[];

  loading: boolean;

  error: string | null;
}

const initialState: FinanceState = {
  ledgers: [],

  accountsPayable: [],

  accountsReceivable: [],

  paymentRuns: [],

  currencyRates: [],

  loading: false,

  error: null,
};

/* ===========================
   Error Helper
=========================== */

const getErrorMessage = (
  error: unknown,
  fallback: string
): string => {
  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};

/* ===========================
   GET GENERAL LEDGER
=========================== */

export const fetchGeneralLedger =
  createAsyncThunk<
    GeneralLedger[],
    void,
    { rejectValue: string }
  >(
    "finance/fetchGeneralLedger",
    async (_, { rejectWithValue }) => {
      try {
        const response =
          await getGeneralLedger();

        return response.data.data;
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Failed to fetch ledger"
          )
        );
      }
    }
  );

/* ===========================
   CREATE LEDGER
=========================== */

export const createLedgerEntry =
  createAsyncThunk<
    GeneralLedger,
    CreateLedgerEntryPayload,
    { rejectValue: string }
  >(
    "finance/createLedgerEntry",
    async (
      payload,
      { rejectWithValue }
    ) => {
      try {
        const response =
          await createLedgerEntryApi(
            payload
          );

        return response.data.data;
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Failed to create ledger entry"
          )
        );
      }
    }
  );

/* ===========================
   UPDATE LEDGER
=========================== */

export const updateLedgerEntry =
  createAsyncThunk<
    GeneralLedger,
    UpdateLedgerEntryPayload,
    { rejectValue: string }
  >(
    "finance/updateLedgerEntry",
    async (
      { id, data },
      { rejectWithValue }
    ) => {
      try {
        const response =
          await updateLedgerEntryApi(
            id,
            data
          );

        return response.data.data;
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Failed to update ledger entry"
          )
        );
      }
    }
  );

/* ===========================
   DELETE LEDGER
=========================== */

export const deleteLedgerEntry =
  createAsyncThunk<
    string,
    string,
    { rejectValue: string }
  >(
    "finance/deleteLedgerEntry",
    async (
      id,
      { rejectWithValue }
    ) => {
      try {
        await deleteLedgerEntryApi(id);

        return id;
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Failed to delete ledger entry"
          )
        );
      }
    }
  );

/* ===========================
   ACCOUNTS PAYABLE
=========================== */

export const fetchAccountsPayable =
  createAsyncThunk<
    AccountsPayable[],
    void,
    { rejectValue: string }
  >(
    "finance/fetchAccountsPayable",
    async (_, { rejectWithValue }) => {
      try {
        const response =
          await getAPInvoices();

        return response.data.data;
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Failed to fetch accounts payable"
          )
        );
      }
    }
  );

/* ===========================
   ACCOUNTS RECEIVABLE
=========================== */

export const fetchAccountsReceivable =
  createAsyncThunk<
    AccountsReceivable[],
    void,
    { rejectValue: string }
  >(
    "finance/fetchAccountsReceivable",
    async (_, { rejectWithValue }) => {
      try {
        const response =
          await getARInvoices();

        return response.data.data;
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Failed to fetch accounts receivable"
          )
        );
      }
    }
  );

/* ===========================
   PAYMENT RUNS
=========================== */

export const fetchPaymentRuns =
  createAsyncThunk<
    PaymentRun[],
    void,
    { rejectValue: string }
  >(
    "finance/fetchPaymentRuns",
    async (_, { rejectWithValue }) => {
      try {
        const response =
          await getPaymentRuns();

        return response.data.data;
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Failed to fetch payment runs"
          )
        );
      }
    }
  );

/* ===========================
   CURRENCY RATES
=========================== */

export const fetchCurrencyRates =
  createAsyncThunk<
    CurrencyRate[],
    void,
    { rejectValue: string }
  >(
    "finance/fetchCurrencyRates",
    async (_, { rejectWithValue }) => {
      try {
        const response =
          await getCurrencyRates();

        return response.data.data;
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Failed to fetch currency rates"
          )
        );
      }
    }
  );

/* ===========================
   SLICE
=========================== */

const financeSlice = createSlice({
  name: "finance",

  initialState,

  reducers: {
    clearFinanceError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      /* =========================
         FETCH LEDGER
      ========================= */

      .addCase(
        fetchGeneralLedger.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        fetchGeneralLedger.fulfilled,
        (state, action) => {
          state.loading = false;

          state.ledgers = action.payload;
        }
      )

      .addCase(
        fetchGeneralLedger.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload ??
            "Failed to fetch ledger";
        }
      )

      /* =========================
         CREATE LEDGER
      ========================= */

      .addCase(
        createLedgerEntry.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        createLedgerEntry.fulfilled,
        (state, action) => {
          state.loading = false;

          state.ledgers.unshift(
            action.payload
          );
        }
      )

      .addCase(
        createLedgerEntry.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload ??
            "Failed to create ledger entry";
        }
      )

      /* =========================
         UPDATE LEDGER
      ========================= */

      .addCase(
        updateLedgerEntry.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        updateLedgerEntry.fulfilled,
        (state, action) => {
          state.loading = false;

          const index =
            state.ledgers.findIndex(
              (entry) =>
                entry._id ===
                action.payload._id
            );

          if (index !== -1) {
            state.ledgers[index] =
              action.payload;
          }
        }
      )

      .addCase(
        updateLedgerEntry.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload ??
            "Failed to update ledger entry";
        }
      )

      /* =========================
         DELETE LEDGER
      ========================= */

      .addCase(
        deleteLedgerEntry.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        deleteLedgerEntry.fulfilled,
        (state, action) => {
          state.loading = false;

          state.ledgers =
            state.ledgers.filter(
              (entry) =>
                entry._id !==
                action.payload
            );
        }
      )

      .addCase(
        deleteLedgerEntry.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload ??
            "Failed to delete ledger entry";
        }
      )

      /* =========================
         ACCOUNTS PAYABLE
      ========================= */

      .addCase(
        fetchAccountsPayable.fulfilled,
        (state, action) => {
          state.accountsPayable =
            action.payload;
        }
      )

      /* =========================
         ACCOUNTS RECEIVABLE
      ========================= */

      .addCase(
        fetchAccountsReceivable.fulfilled,
        (state, action) => {
          state.accountsReceivable =
            action.payload;
        }
      )

      /* =========================
         PAYMENT RUNS
      ========================= */

      .addCase(
        fetchPaymentRuns.fulfilled,
        (state, action) => {
          state.paymentRuns =
            action.payload;
        }
      )

      /* =========================
         CURRENCY RATES
      ========================= */

      .addCase(
        fetchCurrencyRates.fulfilled,
        (state, action) => {
          state.currencyRates =
            action.payload;
        }
      );
  },
});

/* ===========================
   ACTIONS
=========================== */

export const {
  clearFinanceError,
} = financeSlice.actions;

/* ===========================
   SELECTORS
=========================== */

export const selectGeneralLedger = (
  state: RootState
) => state.finance.ledgers;

export const selectFinanceLoading = (
  state: RootState
) => state.finance.loading;

export const selectFinanceError = (
  state: RootState
) => state.finance.error;

export const selectAccountsPayable = (
  state: RootState
) => state.finance.accountsPayable;

export const selectAccountsReceivable = (
  state: RootState
) => state.finance.accountsReceivable;

export const selectPaymentRuns = (
  state: RootState
) => state.finance.paymentRuns;

export const selectCurrencyRates = (
  state: RootState
) => state.finance.currencyRates;

export default financeSlice.reducer;