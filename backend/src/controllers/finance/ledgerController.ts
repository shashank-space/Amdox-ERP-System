import {
  Request,
  Response,
} from "express";

import ledgerService from "../../services/finance/ledgerService";

/* =========================================================
   AUTH USER
========================================================= */

interface AuthenticatedUser {
  userId: string;
  tenantId: string;
  role: string;
  email?: string;
  permissions?: string[];
}

/* =========================================================
   GET AUTH USER
========================================================= */

const getAuthenticatedUser = (
  res: Response
): AuthenticatedUser | null => {
  const authUser =
    res.locals.authUser as
      | AuthenticatedUser
      | undefined;

  if (!authUser) {
    return null;
  }

  return authUser;
};

/* =========================================================
   GET ALL LEDGER ENTRIES
========================================================= */

export const getLedgerEntries = async (
  req: Request,
  res: Response
) => {
  try {
    console.log(
      "================================================="
    );

    console.log(
      "GET LEDGER ENTRIES"
    );

    const authUser =
      getAuthenticatedUser(res);

    console.log(
      "LEDGER AUTH USER:",
      authUser
    );

    if (!authUser) {
      console.error(
        "LEDGER ERROR: Authentication user missing"
      );

      return res.status(401).json({
        success: false,
        message:
          "Authenticated user not found",
        code: "AUTH_USER_MISSING",
      });
    }

    console.log(
      "LEDGER USER ID:",
      authUser.userId
    );

    console.log(
      "LEDGER TENANT ID:",
      authUser.tenantId
    );

    console.log(
      "LEDGER ROLE:",
      authUser.role
    );

    const entries =
      await ledgerService.getAllEntries(
        authUser.tenantId
      );

    console.log(
      "GET LEDGER ENTRIES - COUNT:",
      entries.length
    );

    console.log(
      "================================================="
    );

    return res.status(200).json({
      success: true,
      data: entries,
    });
  } catch (error) {
    console.error(
      "GET LEDGER ENTRIES ERROR:",
      error
    );

    const message =
      error instanceof Error
        ? error.message
        : "Failed to fetch ledger entries";

    return res.status(500).json({
      success: false,
      message,
    });
  }
};

/* =========================================================
   GET SINGLE LEDGER ENTRY
========================================================= */

export const getLedgerEntry = async (
  req: Request,
  res: Response
) => {
  try {
    const authUser =
      getAuthenticatedUser(res);

    console.log(
      "GET SINGLE LEDGER AUTH USER:",
      authUser
    );

    if (!authUser) {
      return res.status(401).json({
        success: false,
        message:
          "Authenticated user not found",
        code: "AUTH_USER_MISSING",
      });
    }

    const entry =
      await ledgerService.getEntryById(
        req.params.id,
        authUser.tenantId
      );

    if (!entry) {
      return res.status(404).json({
        success: false,
        message:
          "Ledger entry not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: entry,
    });
  } catch (error) {
    console.error(
      "GET SINGLE LEDGER ERROR:",
      error
    );

    const message =
      error instanceof Error
        ? error.message
        : "Failed to fetch ledger entry";

    return res.status(400).json({
      success: false,
      message,
    });
  }
};

/* =========================================================
   CREATE LEDGER ENTRY
========================================================= */

export const createLedgerEntry = async (
  req: Request,
  res: Response
) => {
  try {
    console.log(
      "================================================="
    );

    console.log(
      "CREATE LEDGER REQUEST"
    );

    console.log(
      "REQUEST BODY:",
      req.body
    );

    const authUser =
      getAuthenticatedUser(res);

    console.log(
      "CREATE LEDGER AUTH USER:",
      authUser
    );

    if (!authUser) {
      return res.status(401).json({
        success: false,
        message:
          "Authenticated user not found",
        code: "AUTH_USER_MISSING",
      });
    }

    console.log(
      "AUTH USER ID:",
      authUser.userId
    );

    console.log(
      "AUTH TENANT ID:",
      authUser.tenantId
    );

    console.log(
      "AUTH ROLE:",
      authUser.role
    );

    // ==================================================
    // BUILD LEDGER DATA
    // ==================================================

    const ledgerData = {
      entryNumber:
        req.body.entryNumber,

      date:
        req.body.date,

      description:
        req.body.description,

      debitAmount:
        Number(req.body.debitAmount || 0),

      creditAmount:
        Number(req.body.creditAmount || 0),

      // NEVER take tenantId from frontend.
      tenantId:
        authUser.tenantId,

      createdBy:
        authUser.userId,
    };

    console.log(
      "CREATE LEDGER SERVICE DATA:",
      ledgerData
    );

    // ==================================================
    // CREATE
    // ==================================================

    const entry =
      await ledgerService.createEntry(
        ledgerData
      );

    console.log(
      "LEDGER CREATED SUCCESSFULLY:",
      entry
    );

    console.log(
      "================================================="
    );

    return res.status(201).json({
      success: true,
      message:
        "Ledger entry created successfully",
      data: entry,
    });
  } catch (error) {
    console.error(
      "================================================="
    );

    console.error(
      "CREATE LEDGER ERROR:",
      error
    );

    console.error(
      "================================================="
    );

    const message =
      error instanceof Error
        ? error.message
        : "Failed to create ledger entry";

    return res.status(400).json({
      success: false,
      message,
    });
  }
};

/* =========================================================
   UPDATE LEDGER ENTRY
========================================================= */

export const updateLedgerEntry = async (
  req: Request,
  res: Response
) => {
  try {
    const authUser =
      getAuthenticatedUser(res);

    console.log(
      "UPDATE LEDGER AUTH USER:",
      authUser
    );

    if (!authUser) {
      return res.status(401).json({
        success: false,
        message:
          "Authenticated user not found",
        code: "AUTH_USER_MISSING",
      });
    }

    const entry =
      await ledgerService.updateEntry(
        req.params.id,
        req.body,
        authUser.tenantId
      );

    if (!entry) {
      return res.status(404).json({
        success: false,
        message:
          "Ledger entry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "Ledger entry updated successfully",
      data: entry,
    });
  } catch (error) {
    console.error(
      "UPDATE LEDGER ERROR:",
      error
    );

    const message =
      error instanceof Error
        ? error.message
        : "Failed to update ledger entry";

    return res.status(400).json({
      success: false,
      message,
    });
  }
};

/* =========================================================
   DELETE LEDGER ENTRY
========================================================= */

export const deleteLedgerEntry = async (
  req: Request,
  res: Response
) => {
  try {
    const authUser =
      getAuthenticatedUser(res);

    console.log(
      "DELETE LEDGER AUTH USER:",
      authUser
    );

    if (!authUser) {
      return res.status(401).json({
        success: false,
        message:
          "Authenticated user not found",
        code: "AUTH_USER_MISSING",
      });
    }

    const entry =
      await ledgerService.deleteEntry(
        req.params.id,
        authUser.tenantId
      );

    if (!entry) {
      return res.status(404).json({
        success: false,
        message:
          "Ledger entry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "Ledger entry deleted successfully",
      data: entry,
    });
  } catch (error) {
    console.error(
      "DELETE LEDGER ERROR:",
      error
    );

    const message =
      error instanceof Error
        ? error.message
        : "Failed to delete ledger entry";

    return res.status(400).json({
      success: false,
      message,
    });
  }
};