import api from "./api";

import type {
  GeneralLedger,
  AccountsPayable,
  AccountsReceivable,
  PaymentRun,
  CurrencyRate,
} from "../types/finance";

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export const getFinanceDashboard = () => api.get("/finance/dashboard");

export const getGeneralLedger = () =>
  api.get<ApiResponse<GeneralLedger[]>>("/finance/ledger");

export const getLedgerById = (id: string) =>
  api.get<ApiResponse<GeneralLedger>>(`/finance/ledger/${id}`);

export const createLedgerEntry = (data: Partial<GeneralLedger>) =>
  api.post<ApiResponse<GeneralLedger>>("/finance/ledger", data);

export const updateLedgerEntry = (
  id: string,
  data: Partial<GeneralLedger>
) => api.put<ApiResponse<GeneralLedger>>(`/finance/ledger/${id}`, data);

export const deleteLedgerEntry = (id: string) =>
  api.delete<ApiResponse<GeneralLedger>>(`/finance/ledger/${id}`);

/* ===========================
   Accounts Payable (/finance/ap)
=========================== */

export const getAPInvoices = () =>
  api.get<ApiResponse<AccountsPayable[]>>("/finance/ap");

export const createAPInvoice = (data: Record<string, unknown>) => {
  const invNo =
    String(data.invoiceNumber || data.paymentNumber || "").trim() ||
    `AP-${Date.now().toString().slice(-6)}`;
  return api.post<ApiResponse<AccountsPayable>>("/finance/ap", {
    ...data,
    invoiceNumber: invNo,
    paymentNumber: invNo,
    amount: Number(data.amount ?? 0),
    paymentMethod: data.paymentMethod || "BANK_TRANSFER",
  });
};

export const updateAPInvoiceStatus = (id: string, status: string) =>
  api.patch<ApiResponse<AccountsPayable>>(`/finance/ap/${id}/status`, {
    status,
  });

/* ===========================
   Accounts Receivable (/finance/ar)
=========================== */

export const getARInvoices = () =>
  api.get<ApiResponse<AccountsReceivable[]>>("/finance/ar");

export const createARInvoice = (data: Record<string, unknown>) => {
  const invNo =
    String(data.invoiceNumber || "").trim() ||
    `AR-${Date.now().toString().slice(-6)}`;
  return api.post<ApiResponse<AccountsReceivable>>("/finance/ar", {
    ...data,
    invoiceNumber: invNo,
    customerName: String(data.customerName || data.customer || "Customer").trim(),
    totalAmount: Number(data.totalAmount ?? data.amount ?? 0),
  });
};

export const updateARInvoiceStatus = (id: string, status: string) =>
  api.patch<ApiResponse<AccountsReceivable>>(`/finance/ar/${id}/status`, {
    status,
  });

/* ===========================
   Payment Runs
=========================== */

export const getPaymentRuns = async () => {
  try {
    return await api.get<ApiResponse<PaymentRun[]>>("/finance/payment-runs");
  } catch {
    // Fallback if deployed backend lacks /finance/payment-runs yet
    const apRes = await api.get<ApiResponse<unknown[]>>("/finance/ap");
    const items = Array.isArray(apRes.data?.data) ? apRes.data.data : [];
    return {
      ...apRes,
      data: {
        success: true,
        data: items.map((item, idx) => {
          const rec = item as Record<string, unknown>;
          return {
            _id: String(rec._id ?? idx),
            batchNo: String(rec.paymentNumber ?? rec.invoiceNumber ?? `PAY-${idx + 1}`),
            paymentDate: String(rec.paymentDate ?? rec.createdAt ?? new Date().toISOString()),
            totalPayments: 1,
            totalAmount: Number(rec.amount ?? 0),
            status: String(rec.status ?? "Completed") === "Pending" ? "Pending" : "Completed",
          };
        }) as unknown as PaymentRun[],
      },
    };
  }
};

export const processPaymentRun = async (data: Record<string, unknown>) => {
  try {
    return await api.post<ApiResponse<PaymentRun>>("/finance/payment-runs", data);
  } catch {
    // Fallback to /finance/ap on older deployed backend
    return api.post<ApiResponse<PaymentRun>>("/finance/ap", {
      paymentNumber: data.batchNo || `BATCH-${Date.now().toString().slice(-6)}`,
      amount: Number(data.totalAmount ?? 0),
      paymentDate: data.paymentDate || new Date().toISOString(),
      paymentMethod: "BANK_TRANSFER",
    });
  }
};

/* ===========================
   Currency
=========================== */

export const getCurrencyRates = () =>
  api.get<ApiResponse<CurrencyRate[]>>("/finance/currency");

export const updateCurrencyRate = async (data: Record<string, unknown>) => {
  try {
    return await api.put<ApiResponse<CurrencyRate[] | CurrencyRate>>(
      "/finance/currency",
      data
    );
  } catch {
    if (data.code) {
      return api.post<ApiResponse<CurrencyRate>>("/finance/currency", data);
    }
    return api.get<ApiResponse<CurrencyRate[]>>("/finance/currency");
  }
};
