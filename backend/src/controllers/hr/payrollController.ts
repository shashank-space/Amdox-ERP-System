import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import Payroll from "../../models/hr/Payroll";
import Employee from "../../models/hr/Employee";
import payrollEngine from "../../services/hr/payrollEngine";

export const getPayrolls = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const tenantId = req.user?.tenantId;
    const filter: Record<string, unknown> = {};

    if (tenantId) {
      const tenantEmployees = await Employee.find({ tenantId }).select("_id");
      const employeeIds = tenantEmployees.map((e) => e._id);
      filter.employeeId = { $in: employeeIds };
    }

    const payrolls = await Payroll.find(filter)
      .populate("employeeId", "firstName lastName employeeCode email")
      .sort({ year: -1, month: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      data: payrolls,
    });
  } catch (error) {
    next(error);
  }
};

export const processPayroll = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      employeeId,
      month,
      year,
      basicSalary = 0,
      allowances = 0,
      deductions = 0,
      bonus = 0,
      tax = 0,
      status = "PROCESSED",
    } = req.body;

    if (!employeeId || !mongoose.Types.ObjectId.isValid(employeeId)) {
      res.status(400).json({
        success: false,
        message: "Valid employee is required",
      });
      return;
    }

    const basic = Number(basicSalary) || 0;
    const allow = Number(allowances) || 0;
    const ded = Number(deductions) || 0;
    const bonusAmt = Number(bonus) || 0;
    const taxAmt = Number(tax) || 0;

    const netSalary =
      payrollEngine.calculateNetSalary(basic, allow + bonusAmt, ded + taxAmt);

    const normalizedStatus = String(status).toUpperCase();
    const validStatus: "DRAFT" | "PROCESSED" | "PAID" =
      normalizedStatus === "DRAFT"
        ? "DRAFT"
        : normalizedStatus === "PAID"
        ? "PAID"
        : "PROCESSED";

    const payroll = await Payroll.create({
      employeeId,
      month: Number(month) || new Date().getMonth() + 1,
      year: Number(year) || new Date().getFullYear(),
      basicSalary: basic,
      allowances: allow,
      deductions: ded + taxAmt,
      netSalary,
      status: validStatus,
    });

    const populated = await payroll.populate(
      "employeeId",
      "firstName lastName employeeCode email"
    );

    res.status(201).json({
      success: true,
      data: populated,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePayrollStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const status = String(req.body.status || "PAID").toUpperCase();
    const payroll = await Payroll.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate("employeeId", "firstName lastName employeeCode email");

    if (!payroll) {
      res.status(404).json({
        success: false,
        message: "Payroll record not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: payroll,
    });
  } catch (error) {
    next(error);
  }
};

export const calculatePayroll = async (
  req: Request,
  res: Response
) => {
  const {
    basicSalary = 0,
    allowances = 0,
    deductions = 0,
  } = req.body;

  const netSalary = payrollEngine.calculateNetSalary(
    Number(basicSalary),
    Number(allowances),
    Number(deductions)
  );

  res.status(200).json({
    success: true,
    netSalary,
  });
};
