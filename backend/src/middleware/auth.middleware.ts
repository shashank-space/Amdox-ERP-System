import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token =
    req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized"
    });
  }

  try {
    jwt.verify(
      token,
      process.env.JWT_SECRET as string
    );

    next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Invalid Token"
    });
  }
};

export default authMiddleware;