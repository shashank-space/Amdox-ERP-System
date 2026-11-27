import {
  Request,
  Response,
} from "express";

import mongoose from "mongoose";

import employeeService from "../../services/hr/employeeService";

import notificationService from "../../services/notification/notificationService";

import {
  NotificationType,
  NotificationStatus,
} from "../../models/notification/Notification";

// ==================================================
// GET ALL EMPLOYEES
// GET /api/hr/employees
// ==================================================

export const getEmployees = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const tenantId = req.user?.tenantId;

    if (!tenantId) {
      res.status(401).json({
        success: false,
        message: "Tenant ID is missing",
      });
      return;
    }

    const employees =
      await employeeService.getAllEmployees(
        tenantId
      );

    res.status(200).json({
      success: true,
      data: employees,
    });
  } catch (error) {
    console.error(
      "Get employees error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch employees",
    });
  }
};

// ==================================================
// GET EMPLOYEE BY ID
// GET /api/hr/employees/:id
// ==================================================

export const getEmployee = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const tenantId = req.user?.tenantId;

    if (!tenantId) {
      res.status(401).json({
        success: false,
        message: "Tenant ID is missing",
      });
      return;
    }

    const employee =
      await employeeService.getEmployeeById(
        req.params.id,
        tenantId
      );

    if (!employee) {
      res.status(404).json({
        success: false,
        message: "Employee not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    console.error(
      "Get employee error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch employee",
    });
  }
};

// ==================================================
// CREATE EMPLOYEE
// POST /api/hr/employees
// ==================================================

export const createEmployee = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // ------------------------------------------------
    // AUTHENTICATED USER
    // ------------------------------------------------

    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const tenantId = req.user.tenantId;
    const userId = req.user.userId;

    if (!tenantId) {
      res.status(401).json({
        success: false,
        message:
          "Tenant ID is missing from authenticated user",
      });
      return;
    }

    if (!userId) {
      res.status(401).json({
        success: false,
        message:
          "User ID is missing from authenticated user",
      });
      return;
    }

    // ------------------------------------------------
    // VALIDATE OBJECT IDS
    // ------------------------------------------------

    if (!mongoose.Types.ObjectId.isValid(tenantId)) {
      res.status(400).json({
        success: false,
        message: "Invalid tenant ID",
      });
      return;
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
      return;
    }

    console.log(
      "========================================"
    );

    console.log(
      "CREATE EMPLOYEE REQUEST"
    );

    console.log(
      "BODY:",
      req.body
    );

    console.log(
      "TENANT:",
      tenantId
    );

    console.log(
      "USER:",
      userId
    );

    // ------------------------------------------------
    // READ BODY
    // ------------------------------------------------

    const {
      employeeCode,
      firstName,
      lastName,
      email,
      phone,
      department,
      designation,
      joiningDate,
      basicSalary,
      status,
    } = req.body ?? {};

    // ------------------------------------------------
    // EMPLOYEE CODE
    // ------------------------------------------------

    if (
      typeof employeeCode !== "string" ||
      employeeCode.trim() === ""
    ) {
      res.status(400).json({
        success: false,
        message: "Employee code is required",
        field: "employeeCode",
      });
      return;
    }

    const normalizedEmployeeCode =
      employeeCode
        .trim()
        .toUpperCase();

    // ------------------------------------------------
    // FIRST NAME
    // ------------------------------------------------

    if (
      typeof firstName !== "string" ||
      firstName.trim() === ""
    ) {
      res.status(400).json({
        success: false,
        message: "First name is required",
        field: "firstName",
      });
      return;
    }

    // ------------------------------------------------
    // LAST NAME
    // ------------------------------------------------

    if (
      typeof lastName !== "string" ||
      lastName.trim() === ""
    ) {
      res.status(400).json({
        success: false,
        message: "Last name is required",
        field: "lastName",
      });
      return;
    }

    // ------------------------------------------------
    // EMAIL
    // ------------------------------------------------

    if (
      typeof email !== "string" ||
      email.trim() === ""
    ) {
      res.status(400).json({
        success: false,
        message: "Email is required",
        field: "email",
      });
      return;
    }

    const normalizedEmail =
      email
        .trim()
        .toLowerCase();

    // ------------------------------------------------
    // EMAIL VALIDATION
    // ------------------------------------------------

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      res.status(400).json({
        success: false,
        message:
          "Please enter a valid email address",
        field: "email",
      });
      return;
    }

    // ------------------------------------------------
    // JOINING DATE
    // ------------------------------------------------

    if (
      joiningDate === undefined ||
      joiningDate === null ||
      joiningDate === ""
    ) {
      res.status(400).json({
        success: false,
        message: "Joining date is required",
        field: "joiningDate",
      });
      return;
    }

    const parsedJoiningDate =
      new Date(joiningDate);

    if (
      Number.isNaN(
        parsedJoiningDate.getTime()
      )
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid joining date",
        field: "joiningDate",
      });
      return;
    }

    // ------------------------------------------------
    // PHONE
    // ------------------------------------------------

    let normalizedPhone:
      | string
      | undefined;

    if (
      typeof phone === "string" &&
      phone.trim() !== ""
    ) {
      normalizedPhone =
        phone.trim();
    }

    // ------------------------------------------------
    // DEPARTMENT
    // ------------------------------------------------

    let normalizedDepartment:
      | string
      | undefined;

    if (
      typeof department === "string" &&
      department.trim() !== ""
    ) {
      normalizedDepartment =
        department.trim();
    }

    // ------------------------------------------------
    // DESIGNATION
    // ------------------------------------------------

    let normalizedDesignation:
      | string
      | undefined;

    if (
      typeof designation === "string" &&
      designation.trim() !== ""
    ) {
      normalizedDesignation =
        designation.trim();
    }

    // ------------------------------------------------
    // BASIC SALARY
    // ------------------------------------------------

    let normalizedSalary = 0;

    if (
      basicSalary !== undefined &&
      basicSalary !== null &&
      basicSalary !== ""
    ) {
      normalizedSalary =
        Number(basicSalary);

      if (
        !Number.isFinite(
          normalizedSalary
        ) ||
        normalizedSalary < 0
      ) {
        res.status(400).json({
          success: false,
          message:
            "Basic salary must be a valid non-negative number",
          field: "basicSalary",
        });
        return;
      }
    }

    // ------------------------------------------------
    // STATUS
    // ------------------------------------------------

    const validStatuses = [
      "ACTIVE",
      "INACTIVE",
      "TERMINATED",
    ] as const;

    let normalizedStatus:
      | "ACTIVE"
      | "INACTIVE"
      | "TERMINATED" =
      "ACTIVE";

    if (
      status !== undefined &&
      status !== null &&
      status !== ""
    ) {
      const statusValue =
        String(status).toUpperCase();

      if (
        !validStatuses.includes(
          statusValue as
            | "ACTIVE"
            | "INACTIVE"
            | "TERMINATED"
        )
      ) {
        res.status(400).json({
          success: false,
          message:
            "Status must be ACTIVE, INACTIVE or TERMINATED",
          field: "status",
        });
        return;
      }

      normalizedStatus =
        statusValue as
          | "ACTIVE"
          | "INACTIVE"
          | "TERMINATED";
    }

    // ------------------------------------------------
    // CHECK DUPLICATE EMPLOYEE CODE
    // ------------------------------------------------

    const existingCode =
      await employeeService.findByEmployeeCode(
        normalizedEmployeeCode,
        tenantId
      );

    if (existingCode) {
      res.status(400).json({
        success: false,
        message:
          "Employee code already exists",
        field: "employeeCode",
      });
      return;
    }

    // ------------------------------------------------
    // CHECK DUPLICATE EMAIL
    // ------------------------------------------------

    const existingEmail =
      await employeeService.findByEmail(
        normalizedEmail,
        tenantId
      );

    if (existingEmail) {
      res.status(400).json({
        success: false,
        message:
          "Employee email already exists",
        field: "email",
      });
      return;
    }

    // ------------------------------------------------
    // FINAL EMPLOYEE DATA
    // ------------------------------------------------

    const employeeData = {
      employeeCode:
        normalizedEmployeeCode,

      firstName:
        firstName.trim(),

      lastName:
        lastName.trim(),

      email:
        normalizedEmail,

      phone:
        normalizedPhone,

      department:
        normalizedDepartment,

      designation:
        normalizedDesignation,

      joiningDate:
        parsedJoiningDate,

      basicSalary:
        normalizedSalary,

      status:
        normalizedStatus,

      tenantId,
    };

    console.log(
      "FINAL EMPLOYEE DATA:",
      employeeData
    );

    // ------------------------------------------------
    // CREATE EMPLOYEE
    // ------------------------------------------------

    const employee =
      await employeeService.createEmployee(
        employeeData,
        tenantId
      );

    console.log(
      "EMPLOYEE CREATED:",
      employee._id
    );

    // ==================================================
    // CREATE NOTIFICATION
    // ==================================================

    try {
      const notification =
        await notificationService.createNotification({
          tenantId:
            new mongoose.Types.ObjectId(
              tenantId
            ),

          recipientId:
            new mongoose.Types.ObjectId(
              userId
            ),

          title:
            "New Employee Added",

          message:
            `${employee.firstName} ${employee.lastName} has been added successfully.`,

          type:
            NotificationType.IN_APP,

          status:
            NotificationStatus.PENDING,

          metadata: {
            employeeId:
              employee._id,

            employeeCode:
              employee.employeeCode,

            employeeName:
              `${employee.firstName} ${employee.lastName}`,

            action:
              "EMPLOYEE_CREATED",
          },
        });

      console.log(
        "========================================"
      );

      console.log(
        "NOTIFICATION CREATED:",
        notification._id
      );

      console.log(
        "NOTIFICATION RECIPIENT:",
        userId
      );

      console.log(
        "========================================"
      );
    } catch (notificationError) {
      // ------------------------------------------------
      // IMPORTANT:
      // Employee creation should NOT fail if
      // notification creation fails.
      // ------------------------------------------------

      console.error(
        "Failed to create employee notification:",
        notificationError
      );
    }

    // ------------------------------------------------
    // RESPONSE
    // ------------------------------------------------

    res.status(201).json({
      success: true,
      message:
        "Employee created successfully",
      data: employee,
    });
  } catch (error: unknown) {
    console.error(
      "========================================"
    );

    console.error(
      "CREATE EMPLOYEE ERROR:"
    );

    console.error(error);

    console.error(
      "========================================"
    );

    // ------------------------------------------------
    // MONGOOSE VALIDATION ERROR
    // ------------------------------------------------

    if (
      error instanceof
      mongoose.Error.ValidationError
    ) {
      const validationErrors =
        Object.entries(
          error.errors
        ).map(
          ([field, value]) => ({
            field,
            message:
              value.message,
          })
        );

      res.status(400).json({
        success: false,
        message:
          "Employee validation failed",
        errors:
          validationErrors,
      });

      return;
    }

    // ------------------------------------------------
    // INVALID OBJECT ID
    // ------------------------------------------------

    if (
      error instanceof
      mongoose.Error.CastError
    ) {
      res.status(400).json({
        success: false,
        message:
          `Invalid ${error.path}`,
        field:
          error.path,
      });

      return;
    }

    // ------------------------------------------------
    // DUPLICATE KEY
    // ------------------------------------------------

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code?: number }).code ===
        11000
    ) {
      const duplicateError =
        error as {
          keyValue?: Record<
            string,
            unknown
          >;
        };

      const duplicateField =
        duplicateError.keyValue
          ? Object.keys(
              duplicateError.keyValue
            )[0]
          : undefined;

      res.status(400).json({
        success: false,

        message:
          duplicateField
            ? `${duplicateField} already exists`
            : "Employee already exists",

        field:
          duplicateField ??
          "unknown",
      });

      return;
    }

    // ------------------------------------------------
    // NORMAL ERROR
    // ------------------------------------------------

    const message =
      error instanceof Error
        ? error.message
        : "Failed to create employee";

    res.status(500).json({
      success: false,
      message,
    });
  }
};

// ==================================================
// UPDATE EMPLOYEE
// PUT /api/hr/employees/:id
// ==================================================

export const updateEmployee = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const tenantId =
      req.user?.tenantId;

    if (!tenantId) {
      res.status(401).json({
        success: false,
        message:
          "Tenant ID is missing",
      });

      return;
    }

    const employee =
      await employeeService.updateEmployee(
        req.params.id,
        tenantId,
        req.body
      );

    if (!employee) {
      res.status(404).json({
        success: false,
        message:
          "Employee not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      message:
        "Employee updated successfully",
      data: employee,
    });
  } catch (error) {
    console.error(
      "Update employee error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to update employee",
    });
  }
};

// ==================================================
// DELETE EMPLOYEE
// DELETE /api/hr/employees/:id
// ==================================================

export const deleteEmployee = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const tenantId =
      req.user?.tenantId;

    if (!tenantId) {
      res.status(401).json({
        success: false,
        message:
          "Tenant ID is missing",
      });

      return;
    }

    const employee =
      await employeeService.deleteEmployee(
        req.params.id,
        tenantId
      );

    if (!employee) {
      res.status(404).json({
        success: false,
        message:
          "Employee not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      message:
        "Employee deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete employee error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to delete employee",
    });
  }
};