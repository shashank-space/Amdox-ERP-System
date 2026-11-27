import { Request, Response } from "express";
import employeeService from "../../services/hr/employeeService";

export const getEmployees = async (
  req: Request,
  res: Response
) => {
  const employees =
    await employeeService.getAllEmployees();

  res.status(200).json({
    success: true,
    data: employees,
  });
};

export const getEmployee = async (
  req: Request,
  res: Response
) => {
  const employee =
    await employeeService.getEmployeeById(
      req.params.id
    );

  res.status(200).json({
    success: true,
    data: employee,
  });
};

export const createEmployee = async (
  req: Request,
  res: Response
) => {
  const employee =
    await employeeService.createEmployee(
      req.body
    );

  res.status(201).json({
    success: true,
    data: employee,
  });
};

export const updateEmployee = async (
  req: Request,
  res: Response
) => {
  const employee =
    await employeeService.updateEmployee(
      req.params.id,
      req.body
    );

  res.status(200).json({
    success: true,
    data: employee,
  });
};

export const deleteEmployee = async (
  req: Request,
  res: Response
) => {
  await employeeService.deleteEmployee(
    req.params.id
  );

  res.status(200).json({
    success: true,
    message: "Employee deleted",
  });
};