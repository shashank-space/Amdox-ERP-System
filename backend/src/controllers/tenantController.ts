import { Request, Response } from "express";

import tenantService from "../services/tenantService";

/* =========================================================
   GET ALL TENANTS
========================================================= */

export const getTenants = async (
  req: Request,
  res: Response
) => {
  try {
    const tenants =
      await tenantService.getAllTenants();

    return res.status(200).json({
      success: true,
      data: tenants,
    });
  } catch (error) {
    console.error(
      "Get tenants error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to load tenants",
    });
  }
};

/* =========================================================
   GET TENANT BY ID
========================================================= */

export const getTenant = async (
  req: Request,
  res: Response
) => {
  try {
    const tenant =
      await tenantService.getTenantById(
        req.params.id
      );

    if (!tenant) {
      return res.status(404).json({
        success: false,
        message: "Tenant not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: tenant,
    });
  } catch (error) {
    console.error(
      "Get tenant error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to load tenant",
    });
  }
};

/* =========================================================
   GET CURRENT TENANT SETTINGS
========================================================= */

export const getCurrentTenant =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      console.log(
        "================================================="
      );

      console.log(
        "GET CURRENT TENANT SETTINGS"
      );

      const authUser =
        res.locals.authUser;

      console.log(
        "TENANT AUTH USER:",
        authUser
      );

      if (!authUser) {
        return res.status(401).json({
          success: false,
          message:
            "Authentication required",
        });
      }

      const tenantId =
        authUser.tenantId;

      console.log(
        "CURRENT TENANT ID:",
        tenantId
      );

      if (!tenantId) {
        return res.status(400).json({
          success: false,
          message:
            "Tenant ID is missing",
        });
      }

      const tenant =
        await tenantService.getCurrentTenant(
          tenantId
        );

      if (!tenant) {
        return res.status(404).json({
          success: false,
          message:
            "Tenant not found",
        });
      }

      console.log(
        "TENANT SETTINGS LOADED:",
        tenant._id
      );

      console.log(
        "================================================="
      );

      return res.status(200).json({
        success: true,
        data: tenant,
      });
    } catch (error) {
      console.error(
        "Get current tenant error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to load tenant settings",
      });
    }
  };

/* =========================================================
   UPDATE CURRENT TENANT SETTINGS
========================================================= */

export const updateCurrentTenant =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      console.log(
        "================================================="
      );

      console.log(
        "UPDATE CURRENT TENANT SETTINGS"
      );

      const authUser =
        res.locals.authUser;

      console.log(
        "TENANT AUTH USER:",
        authUser
      );

      if (!authUser) {
        return res.status(401).json({
          success: false,
          message:
            "Authentication required",
        });
      }

      const tenantId =
        authUser.tenantId;

      console.log(
        "UPDATE TENANT ID:",
        tenantId
      );

      if (!tenantId) {
        return res.status(400).json({
          success: false,
          message:
            "Tenant ID is missing",
        });
      }

      const {
        companyName,
        email,
        phone,
        address,
        enableMultiTenant,
      } = req.body;

      if (
        companyName !== undefined &&
        typeof companyName !== "string"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Company name must be a string",
        });
      }

      if (
        email !== undefined &&
        typeof email !== "string"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Email must be a string",
        });
      }

      if (
        phone !== undefined &&
        typeof phone !== "string"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Phone must be a string",
        });
      }

      if (
        address !== undefined &&
        typeof address !== "string"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Address must be a string",
        });
      }

      if (
        enableMultiTenant !==
          undefined &&
        typeof enableMultiTenant !==
          "boolean"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Enable Multi-Tenant must be boolean",
        });
      }

      const tenant =
        await tenantService.updateCurrentTenant(
          tenantId,
          {
            companyName,
            email,
            phone,
            address,
            enableMultiTenant,
          }
        );

      if (!tenant) {
        return res.status(404).json({
          success: false,
          message:
            "Tenant not found",
        });
      }

      console.log(
        "TENANT SETTINGS UPDATED:",
        tenant
      );

      console.log(
        "================================================="
      );

      return res.status(200).json({
        success: true,
        message:
          "Tenant settings updated successfully",
        data: tenant,
      });
    } catch (error) {
      console.error(
        "Update tenant settings error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to update tenant settings",
      });
    }
  };