
import mongoose from "mongoose";

import ledgerRepository from "../../repositories/finance/ledgerRepository";

/* =========================================================
   TYPES
========================================================= */

export interface CreateLedgerEntryInput {
  entryNumber: string;
  date: string;
  description?: string;
  debitAmount: number;
  creditAmount: number;
  tenantId: string;
  createdBy?: string;
}

export interface UpdateLedgerEntryInput {
  entryNumber?: string;
  date?: string;
  description?: string;
  debitAmount?: number;
  creditAmount?: number;
}

/* =========================================================
   HELPERS
========================================================= */

const validateTenantId = (tenantId: string) => {
  if (!tenantId) {
    throw new Error("Tenant ID is required");
  }

  if (!mongoose.Types.ObjectId.isValid(tenantId)) {
    throw new Error("Invalid tenant ID");
  }
};

/* =========================================================
   LEDGER SERVICE
========================================================= */

class LedgerService {
  /* =======================================================
     GET ALL ENTRIES
  ======================================================= */

  async getAllEntries(tenantId: string) {
    validateTenantId(tenantId);

    return ledgerRepository.findAllByTenant(tenantId);
  }

  /* =======================================================
     GET ENTRY BY ID
  ======================================================= */

  async getEntryById(id: string, tenantId: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error("Invalid ledger entry ID");
    }

    validateTenantId(tenantId);

    return ledgerRepository.findByIdAndTenant(id, tenantId);
  }

  /* =======================================================
     CREATE ENTRY
  ======================================================= */

  async createEntry(data: CreateLedgerEntryInput) {
    validateTenantId(data.tenantId);

    if (!data.entryNumber?.trim()) {
      throw new Error("Entry number is required");
    }

    if (!data.date) {
      throw new Error("Date is required");
    }

    const parsedDate = new Date(data.date);

    if (Number.isNaN(parsedDate.getTime())) {
      throw new Error("Invalid date format. Use YYYY-MM-DD");
    }

    if (
      typeof data.debitAmount !== "number" ||
      !Number.isFinite(data.debitAmount) ||
      data.debitAmount < 0
    ) {
      throw new Error("Debit amount must be zero or greater");
    }

    if (
      typeof data.creditAmount !== "number" ||
      !Number.isFinite(data.creditAmount) ||
      data.creditAmount < 0
    ) {
      throw new Error("Credit amount must be zero or greater");
    }

    if (data.debitAmount === 0 && data.creditAmount === 0) {
      throw new Error(
        "Debit amount or Credit amount must be greater than zero"
      );
    }

    const tenantObjectId = new mongoose.Types.ObjectId(data.tenantId);

    const payload: Record<string, unknown> = {
      entryNumber: data.entryNumber.trim(),
      date: parsedDate,
      description: data.description?.trim() || "",
      debitAmount: data.debitAmount,
      creditAmount: data.creditAmount,
      tenantId: tenantObjectId,
    };

    if (
      data.createdBy &&
      mongoose.Types.ObjectId.isValid(data.createdBy)
    ) {
      payload.createdBy = new mongoose.Types.ObjectId(data.createdBy);
    }

    console.log("LEDGER SERVICE PAYLOAD:", payload);

    return ledgerRepository.create(payload);
  }

  /* =======================================================
     UPDATE ENTRY
  ======================================================= */

  async updateEntry(
    id: string,
    data: UpdateLedgerEntryInput,
    tenantId: string
  ) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error("Invalid ledger entry ID");
    }

    validateTenantId(tenantId);

    if (
      data.debitAmount !== undefined &&
      (
        typeof data.debitAmount !== "number" ||
        !Number.isFinite(data.debitAmount) ||
        data.debitAmount < 0
      )
    ) {
      throw new Error("Debit amount must be zero or greater");
    }

    if (
      data.creditAmount !== undefined &&
      (
        typeof data.creditAmount !== "number" ||
        !Number.isFinite(data.creditAmount) ||
        data.creditAmount < 0
      )
    ) {
      throw new Error("Credit amount must be zero or greater");
    }

    if (
      data.debitAmount !== undefined &&
      data.creditAmount !== undefined &&
      data.debitAmount === 0 &&
      data.creditAmount === 0
    ) {
      throw new Error(
        "Debit amount or Credit amount must be greater than zero"
      );
    }

    const updateData: Record<string, unknown> = {};

    if (data.entryNumber !== undefined) {
      const entryNumber = data.entryNumber.trim();

      if (!entryNumber) {
        throw new Error("Entry number is required");
      }

      updateData.entryNumber = entryNumber;
    }

    if (data.description !== undefined) {
      updateData.description = data.description.trim();
    }

    if (data.debitAmount !== undefined) {
      updateData.debitAmount = data.debitAmount;
    }

    if (data.creditAmount !== undefined) {
      updateData.creditAmount = data.creditAmount;
    }

    if (data.date !== undefined) {
      const parsedDate = new Date(data.date);

      if (Number.isNaN(parsedDate.getTime())) {
        throw new Error("Invalid date format. Use YYYY-MM-DD");
      }

      updateData.date = parsedDate;
    }

    return ledgerRepository.updateByIdAndTenant(
      id,
      updateData,
      tenantId
    );
  }

  /* =======================================================
     DELETE ENTRY
  ======================================================= */

  async deleteEntry(id: string, tenantId: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new Error("Invalid ledger entry ID");
    }

    validateTenantId(tenantId);

    return ledgerRepository.deleteByIdAndTenant(
      id,
      tenantId
    );
  }
}

export default new LedgerService();