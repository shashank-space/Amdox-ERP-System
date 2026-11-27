import api from "./api";

import type {
  GeneralLedger,
  AccountsPayable,
  AccountsReceivable,
  PaymentRun,
  CurrencyRate,
} from "../types/finance";

/* ===========================
   API Response Types
=========================== */

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

/* ===========================
   Dashboard
=========================== */

export const getFinanceDashboard = () =>
  api.get("/finance/dashboard");

/* ===========================
   General Ledger
=========================== */

export const getGeneralLedger = () =>
  api.get<ApiResponse<GeneralLedger[]>>(
    "/finance/ledger"
  );

export const getLedgerById = (id: string) =>
  api.get<ApiResponse<GeneralLedger>>(
    `/finance/ledger/${id}`
  );

export const createLedgerEntry = (
  data: Partial<GeneralLedger>
) =>
  api.post<ApiResponse<GeneralLedger>>(
    "/finance/ledger",
    data
  );

export const updateLedgerEntry = (
  id: string,
  data: Partial<GeneralLedger>
) =>
  api.put<ApiResponse<GeneralLedger>>(
    `/finance/ledger/${id}`,
    data
  );

export const deleteLedgerEntry = (
  id: string
) =>
  api.delete<ApiResponse<GeneralLedger>>(
    `/finance/ledger/${id}`
  );

/* ===========================
   Accounts Payable
=========================== */

export const getAPInvoices = () =>
  api.get<ApiResponse<AccountsPayable[]>>(
    "/finance/accounts-payable"
  );

export const createAPInvoice = (
  data: Partial<AccountsPayable>
) =>
  api.post<ApiResponse<AccountsPayable>>(
    "/finance/accounts-payable",
    data
  );

/* ===========================
   Accounts Receivable
=========================== */

export const getARInvoices = () =>
  api.get<ApiResponse<AccountsReceivable[]>>(
    "/finance/accounts-receivable"
  );

export const createARInvoice = (
  data: Partial<AccountsReceivable>
) =>
  api.post<ApiResponse<AccountsReceivable>>(
    "/finance/accounts-receivable",
    data
  );

/* ===========================
   Payment Runs
=========================== */

export const getPaymentRuns = () =>
  api.get<ApiResponse<PaymentRun[]>>(
    "/finance/payment-runs"
  );

export const processPaymentRun = (
  data: Partial<PaymentRun>
) =>
  api.post<ApiResponse<PaymentRun>>(
    "/finance/payment-runs",
    data
  );

/* ===========================
   Currency
=========================== */

export const getCurrencyRates = () =>
  api.get<ApiResponse<CurrencyRate[]>>(
    "/finance/currency"
  );

export const updateCurrencyRate = (
  data: Partial<CurrencyRate>
) =>
  api.put<ApiResponse<CurrencyRate>>(
    "/finance/currency",
    data
  );