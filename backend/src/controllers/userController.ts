import { Request, Response } from "express";
import userService from "../services/userService";

export const getUsers = async (
  req: Request,
  res: Response
) => {
  const users =
    await userService.getAllUsers();

  return res.status(200).json({
    success: true,
    data: users,
  });
};

export const getUser = async (
  req: Request,
  res: Response
) => {
  const user =
    await userService.getUserById(
      req.params.id
    );

  return res.status(200).json({
    success: true,
    data: user,
  });
};