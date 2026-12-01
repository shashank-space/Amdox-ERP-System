import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User";
import userService from "../services/userService";

const sanitizeUser = (user: unknown) => {
  if (!user) return null;
  const obj =
    typeof (user as { toObject?: () => Record<string, unknown> }).toObject === "function"
      ? (user as { toObject: () => Record<string, unknown> }).toObject()
      : { ...(user as Record<string, unknown>) };
  const { password: _removed, ...safe } = obj;
  void _removed;
  return safe;
};

export const getUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const tenantId = req.user?.tenantId;
    const users = tenantId
      ? await User.find({ tenantId }).select("-password").sort({ createdAt: -1 })
      : await User.find().select("-password").sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    return next(error);
  }
};

export const getUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await userService.getUserById(req.params.id);

    return res.status(200).json({
      success: true,
      data: sanitizeUser(user),
    });
  } catch (error) {
    return next(error);
  }
};

export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const firstName = String(req.body.firstName || "").trim();
    const lastName = String(req.body.lastName || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const role = String(req.body.role || "employee").trim();

    if (!firstName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "First name, email, and password are required",
      });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "A user with this email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const created = await userService.createUser({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      role,
      tenantId: req.body.tenantId || req.user?.tenantId,
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: sanitizeUser(created),
    });
  } catch (error) {
    return next(error);
  }
};

export const updateUserById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const updateData: Record<string, unknown> = {};

    if (req.body.firstName !== undefined) {
      updateData.firstName = String(req.body.firstName).trim();
    }
    if (req.body.lastName !== undefined) {
      updateData.lastName = String(req.body.lastName).trim();
    }
    if (req.body.email !== undefined) {
      updateData.email = String(req.body.email).trim().toLowerCase();
    }
    if (req.body.role !== undefined) {
      updateData.role = String(req.body.role).trim();
    }
    if (req.body.password) {
      updateData.password = await bcrypt.hash(String(req.body.password), 10);
    }

    const updated = await userService.updateUser(req.params.id, updateData);
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: sanitizeUser(updated),
    });
  } catch (error) {
    return next(error);
  }
};

export const deleteUserById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const deleted = await userService.deleteUser(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    return next(error);
  }
};

export const updateProfile = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const {
      firstName,
      lastName,
      email,
    } = req.body;

    const updatedUser =
      await userService.updateUser(
        userId,
        {
          firstName,
          lastName,
          email,
        }
      );

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: sanitizeUser(updatedUser),
    });
  } catch (error) {
    console.error(
      "Update profile error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
};
