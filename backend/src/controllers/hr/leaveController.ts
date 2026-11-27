import { Request, Response } from "express";
import leaveService from "../../services/hr/leaveService";

export const getLeaves = async (
  req: Request,
  res: Response
) => {
  const leaves =
    await leaveService.getAllLeaves();

  res.status(200).json({
    success: true,
    data: leaves,
  });
};

export const applyLeave = async (
  req: Request,
  res: Response
) => {
  const leave =
    await leaveService.applyLeave(
      req.body
    );

  res.status(201).json({
    success: true,
    data: leave,
  });
};

export const approveLeave = async (
  req: Request,
  res: Response
) => {
  const leave =
    await leaveService.approveLeave(
      req.params.id
    );

  res.status(200).json({
    success: true,
    data: leave,
  });
};

export const rejectLeave = async (
  req: Request,
  res: Response
) => {
  const leave =
    await leaveService.rejectLeave(
      req.params.id
    );

  res.status(200).json({
    success: true,
    data: leave,
  });
};