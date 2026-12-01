
import { Request, Response, NextFunction } from "express";
import leaveService from "../../services/hr/leaveService";

const getAuthUser = (res: Response) => {
  return res.locals.authUser as
    | { tenantId?: string; userId?: string }
    | undefined;
};

export const getLeaves = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = getAuthUser(res);

    if (!user?.tenantId) {
      res.status(401).json({
        success: false,
        message: "Authenticated tenant information is missing",
      });
      return;
    }

    const leaves = await leaveService.getAllLeaves(user.tenantId);

    res.status(200).json({
      success: true,
      data: leaves,
    });
  } catch (error) {
    next(error);
  }
};

export const applyLeave = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = getAuthUser(res);

    if (!user?.tenantId) {
      res.status(401).json({
        success: false,
        message: "Authenticated tenant information is missing",
      });
      return;
    }

    const leave = await leaveService.applyLeave(
      req.body,
      user.tenantId
    );

    res.status(201).json({
      success: true,
      data: leave,
    });
  } catch (error) {
    next(error);
  }
};

export const approveLeave = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = getAuthUser(res);

    if (!user?.tenantId) {
      res.status(401).json({
        success: false,
        message: "Authenticated tenant information is missing",
      });
      return;
    }

    const leave = await leaveService.approveLeave(
      req.params.id,
      user.tenantId,
      user.userId
    );

    res.status(200).json({
      success: true,
      data: leave,
    });
  } catch (error) {
    next(error);
  }
};

export const rejectLeave = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = getAuthUser(res);

    if (!user?.tenantId) {
      res.status(401).json({
        success: false,
        message: "Authenticated tenant information is missing",
      });
      return;
    }

    const leave = await leaveService.rejectLeave(
      req.params.id,
      user.tenantId,
      user.userId
    );

    res.status(200).json({
      success: true,
      data: leave,
    });
  } catch (error) {
    next(error);
  }
};
