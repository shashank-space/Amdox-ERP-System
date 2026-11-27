import mongoose from "mongoose";

import JournalEntry from "../../models/finance/JournalEntry";
import { BaseRepository } from "../baseRepository";

class LedgerRepository extends BaseRepository<unknown> {
  constructor() {
    super(JournalEntry);
  }

  /* =========================================================
     GET ALL LEDGER ENTRIES FOR TENANT
  ========================================================= */

  async findAllByTenant(
    tenantId: string
  ) {
    if (
      !mongoose.Types.ObjectId.isValid(
        tenantId
      )
    ) {
      throw new Error(
        "Invalid tenant ID"
      );
    }

    const tenantObjectId =
      new mongoose.Types.ObjectId(
        tenantId
      );

    return JournalEntry.find({
      tenantId: tenantObjectId,
    }).sort({
      date: -1,
      createdAt: -1,
    });
  }

  /* =========================================================
     GET SINGLE LEDGER ENTRY FOR TENANT
  ========================================================= */

  async findByIdAndTenant(
    id: string,
    tenantId: string
  ) {
    if (
      !mongoose.Types.ObjectId.isValid(
        id
      )
    ) {
      throw new Error(
        "Invalid ledger entry ID"
      );
    }

    if (
      !mongoose.Types.ObjectId.isValid(
        tenantId
      )
    ) {
      throw new Error(
        "Invalid tenant ID"
      );
    }

    const idObjectId =
      new mongoose.Types.ObjectId(id);

    const tenantObjectId =
      new mongoose.Types.ObjectId(
        tenantId
      );

    return JournalEntry.findOne({
      _id: idObjectId,
      tenantId: tenantObjectId,
    });
  }

  /* =========================================================
     FIND BY ACCOUNT FOR TENANT
  ========================================================= */

  async findByAccount(
    accountId: string,
    tenantId: string
  ) {
    if (
      !mongoose.Types.ObjectId.isValid(
        tenantId
      )
    ) {
      throw new Error(
        "Invalid tenant ID"
      );
    }

    const tenantObjectId =
      new mongoose.Types.ObjectId(
        tenantId
      );

    return JournalEntry.find({
      tenantId: tenantObjectId,
      $or: [
        {
          debitAccount: accountId,
        },
        {
          creditAccount: accountId,
        },
      ],
    }).sort({
      date: -1,
      createdAt: -1,
    });
  }

  /* =========================================================
     UPDATE LEDGER ENTRY FOR TENANT
  ========================================================= */

  async updateByIdAndTenant(
    id: string,
    data: Record<string, unknown>,
    tenantId: string
  ) {
    if (
      !mongoose.Types.ObjectId.isValid(
        id
      )
    ) {
      throw new Error(
        "Invalid ledger entry ID"
      );
    }

    if (
      !mongoose.Types.ObjectId.isValid(
        tenantId
      )
    ) {
      throw new Error(
        "Invalid tenant ID"
      );
    }

    const idObjectId =
      new mongoose.Types.ObjectId(id);

    const tenantObjectId =
      new mongoose.Types.ObjectId(
        tenantId
      );

    return JournalEntry.findOneAndUpdate(
      {
        _id: idObjectId,
        tenantId: tenantObjectId,
      },
      data,
      {
        new: true,
        runValidators: true,
      }
    );
  }

  /* =========================================================
     DELETE LEDGER ENTRY FOR TENANT
  ========================================================= */

  async deleteByIdAndTenant(
    id: string,
    tenantId: string
  ) {
    if (
      !mongoose.Types.ObjectId.isValid(
        id
      )
    ) {
      throw new Error(
        "Invalid ledger entry ID"
      );
    }

    if (
      !mongoose.Types.ObjectId.isValid(
        tenantId
      )
    ) {
      throw new Error(
        "Invalid tenant ID"
      );
    }

    const idObjectId =
      new mongoose.Types.ObjectId(id);

    const tenantObjectId =
      new mongoose.Types.ObjectId(
        tenantId
      );

    return JournalEntry.findOneAndDelete({
      _id: idObjectId,
      tenantId: tenantObjectId,
    });
  }
}

export default new LedgerRepository();