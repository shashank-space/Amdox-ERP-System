import { Request, Response } from "express";

export const register = async (
  req: Request,
  res: Response
) => {
  res.status(201).json({
    success: true,
    message: "Register API"
  });
};

export const login = async (
  req: Request,
  res: Response
) => {
  res.status(200).json({
    success: true,
    message: "Login API"
  });
};