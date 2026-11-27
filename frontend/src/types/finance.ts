/* ===========================
   General Ledger
=========================== */

export interface GeneralLedger {
  _id: string;

  entryNumber: string;

  date: string;

  description?: string;

  debitAmount: number;

  creditAmount: number;

  tenantId?: string;

  createdAt?: string;

  updatedAt?: string;
}

/* ===========================
   Create General Ledger Entry
=========================== */

export interface CreateLedgerEntryPayload {
  entryNumber: string;

  date: string;

  description?: string;

  debitAmount: number;

  creditAmount: number;
}

/* ===========================
   Update General Ledger Entry
=========================== */

export interface UpdateLedgerEntryPayload {
  id: string;

  data: {
    entryNumber?: string;

    date?: string;

    description?: string;

    debitAmount?: number;

    creditAmount?: number;
  };
}

/* ===========================
   Accounts Payable
=========================== */

export interface AccountsPayable {
  _id: string;

  vendorName: string;

  invoiceNumber: string;

  invoiceDate: string;

  dueDate: string;

  amount: number;

  status:
    | "Pending"
    | "Approved"
    | "Paid";

  tenantId: string;

  createdAt: string;

  updatedAt: string;
}

/* ===========================
   Accounts Receivable
=========================== */

export interface AccountsReceivable {
  _id: string;

  customerName: string;

  invoiceNumber: string;

  invoiceDate: string;

  dueDate: string;

  amount: number;

  status:
    | "Pending"
    | "Received"
    | "Overdue";

  tenantId: string;

  createdAt: string;

  updatedAt: string;
}

/* ===========================
   Payment Run
=========================== */

export interface PaymentRun {
  _id: string;

  paymentDate: string;

  totalPayments: number;

  totalAmount: number;

  status:
    | "Pending"
    | "Processing"
    | "Completed";

  tenantId: string;

  createdAt: string;

  updatedAt: string;
}

/* ===========================
   Currency Rate
=========================== */

export interface CurrencyRate {
  _id: string;

  baseCurrency: string;

  targetCurrency: string;

  exchangeRate: number;

  effectiveDate: string;

  createdAt: string;

  updatedAt: string;
}

/* ===========================
   Finance Dashboard
=========================== */

export interface FinanceDashboard {
  totalRevenue: number;

  totalExpenses: number;

  totalProfit: number;

  accountsReceivable: number;

  accountsPayable: number;

  pendingPayments: number;

  cashFlow: number;
}