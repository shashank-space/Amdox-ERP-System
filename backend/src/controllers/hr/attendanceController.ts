import { Request, Response } from "express";
import attendanceService from "../../services/hr/attendanceService";

export const getAttendance = async (
  req: Request,
  res: Response
) => {
  const attendance =
    await attendanceService.getAllAttendance();

  res.status(200).json({
    success: true,
    data: attendance,
  });
};

export const markAttendance = async (
  req: Request,
  res: Response
) => {
  const record =
    await attendanceService.markAttendance(
      req.body
    );

  res.status(201).json({
    success: true,
    data: record,
  });
};