import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import Attendance from "../../models/hr/Attendance";

export const getAttendance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const tenantId = req.user?.tenantId;
    const filter = tenantId ? { tenantId } : {};

    const attendance = await Attendance.find(filter)
      .populate("employeeId", "firstName lastName employeeCode email")
      .sort({ attendanceDate: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      data: attendance,
    });
  } catch (error) {
    next(error);
  }
};

export const markAttendance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const tenantId = req.user?.tenantId;
    if (!tenantId) {
      res.status(401).json({
        success: false,
        message: "Authenticated tenant information is missing",
      });
      return;
    }

    const { employeeId, date, attendanceDate, checkIn, checkOut } = req.body;

    if (!employeeId || !mongoose.Types.ObjectId.isValid(employeeId)) {
      res.status(400).json({
        success: false,
        message: "Valid employee is required",
      });
      return;
    }

    const baseDateStr = String(attendanceDate || date || new Date().toISOString().split("T")[0]);
    const parsedDate = new Date(baseDateStr);

    const parseTime = (timeVal?: string) => {
      if (!timeVal) return undefined;
      if (timeVal.includes("T")) return new Date(timeVal);
      return new Date(`${baseDateStr}T${timeVal}:00`);
    };

    const checkInDate = parseTime(checkIn);
    const checkOutDate = parseTime(checkOut);

    let totalHours = Number(req.body.totalHours ?? req.body.workingHours ?? 0);
    if (!totalHours && checkInDate && checkOutDate && checkOutDate > checkInDate) {
      totalHours = Number(
        ((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60)).toFixed(2)
      );
    }

    const record = await Attendance.create({
      employeeId,
      tenantId,
      attendanceDate: Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      totalHours,
    });

    const populated = await record.populate(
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
