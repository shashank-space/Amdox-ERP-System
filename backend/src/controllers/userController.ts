import { Request, Response } from "express";
import userService from "../services/userService";

export const getUsers = async (
  req: Request,
  res: Response
) => {
  const users = await userService.getAllUsers();

  return res.status(200).json({
    success: true,
    data: users,
  });
};

export const getUser = async (
  req: Request,
  res: Response
) => {
  const user = await userService.getUserById(
    req.params.id
  );

  return res.status(200).json({
    success: true,
    data: user,
  });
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
      data: updatedUser,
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