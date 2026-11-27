import { Request, Response } from "express";
import payrollEngine from "../../services/hr/payrollEngine";

export const calculatePayroll = async (
  req: Request,
  res: Response
) => {
  const {
    basicSalary,
    allowances,
    deductions,
  } = req.body;

  const netSalary =
    payrollEngine.calculateNetSalary(
      basicSalary,
      allowances,
      deductions
    );

  res.status(200).json({
    success: true,
    netSalary,
  });
};