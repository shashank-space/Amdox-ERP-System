import {
  Request,
  Response,
  NextFunction,
  RequestHandler,
} from "express";

import jwt from "jsonwebtoken";

import User from "../models/User";

interface JwtPayload {
  userId?: string;
  id?: string;
  tenantId?: string;
  role?: string;
  email?: string;
  permissions?: string[];
}

export interface AuthenticatedUser {
  userId: string;
  tenantId: string;
  role: string;
  email: string;
  permissions: string[];
}

const authMiddleware: RequestHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // ==================================================
    // GET AUTHORIZATION HEADER
    // ==================================================

    const authHeader =
      req.headers.authorization;

    if (
      !authHeader ||
      !authHeader.startsWith("Bearer ")
    ) {
      res.status(401).json({
        success: false,
        message:
          "Authorization token required",
        code: "TOKEN_MISSING",
      });

      return;
    }

    // ==================================================
    // GET TOKEN
    // ==================================================

    const token =
      authHeader
        .substring(7)
        .trim();

    if (!token) {
      res.status(401).json({
        success: false,
        message:
          "Authorization token required",
        code: "TOKEN_MISSING",
      });

      return;
    }

    // ==================================================
    // JWT SECRET
    // ==================================================

    const secret =
      process.env.JWT_SECRET;

    if (!secret) {
      console.error(
        "JWT_SECRET is not configured"
      );

      res.status(500).json({
        success: false,
        message:
          "Authentication configuration error",
        code: "JWT_SECRET_MISSING",
      });

      return;
    }

    // ==================================================
    // VERIFY TOKEN
    // ==================================================

    const decoded =
      jwt.verify(
        token,
        secret
      ) as JwtPayload;

    // ==================================================
    // USER ID
    // ==================================================

    const userId =
      decoded.userId ||
      decoded.id;

    if (!userId) {
      res.status(401).json({
        success: false,
        message:
          "Invalid token: user ID missing",
        code: "USER_ID_MISSING",
      });

      return;
    }

    // ==================================================
    // GET USER FROM DATABASE
    // ==================================================

    const user =
      await User.findById(userId)
        .select(
          "_id tenantId role email"
        )
        .lean();

    if (!user) {
      res.status(401).json({
        success: false,
        message:
          "User associated with token was not found",
        code: "USER_NOT_FOUND",
      });

      return;
    }

    // ==================================================
    // TENANT ID
    // ==================================================

    const tenantId =
      decoded.tenantId ||
      user.tenantId?.toString();

    if (!tenantId) {
      res.status(401).json({
        success: false,
        message:
          "User is not assigned to a tenant",
        code: "TENANT_ID_MISSING",
      });

      return;
    }

    // ==================================================
    // CREATE AUTH USER
    // ==================================================

    const authenticatedUser: AuthenticatedUser = {
      userId:
        user._id.toString(),

      tenantId,

      role:
        decoded.role ||
        user.role ||
        "employee",

      email:
        decoded.email ||
        user.email ||
        "",

      permissions:
        decoded.permissions ||
        [],
    };

    // ==================================================
    // STORE AUTH USER IN RES.LOCALS
    //
    // THIS IS THE IMPORTANT FIX
    // ==================================================

    res.locals.authUser =
      authenticatedUser;

    // ==================================================
    // ALSO KEEP req.user
    //
    // Existing modules can continue using it.
    // ==================================================

    req.user =
      authenticatedUser;

    // ==================================================
    // DEBUG
    // ==================================================

    console.log(
      "Authenticated request:",
      {
        userId:
          authenticatedUser.userId,

        tenantId:
          authenticatedUser.tenantId,

        role:
          authenticatedUser.role,

        path:
          req.method +
          " " +
          req.originalUrl,
      }
    );

    console.log(
      "AUTH USER STORED IN RES.LOCALS:",
      res.locals.authUser
    );

    // ==================================================
    // CONTINUE
    // ==================================================

    next();
  } catch (error) {
    // ==================================================
    // TOKEN EXPIRED
    // ==================================================

    if (
      error instanceof
      jwt.TokenExpiredError
    ) {
      res.status(401).json({
        success: false,
        message:
          "Access token expired",
        code: "TOKEN_EXPIRED",
      });

      return;
    }

    // ==================================================
    // INVALID TOKEN
    // ==================================================

    if (
      error instanceof
      jwt.JsonWebTokenError
    ) {
      res.status(401).json({
        success: false,
        message:
          "Invalid access token",
        code: "TOKEN_INVALID",
      });

      return;
    }

    // ==================================================
    // OTHER ERROR
    // ==================================================

    console.error(
      "Authentication error:",
      error
    );

    res.status(401).json({
      success: false,
      message:
        "Authentication failed",
      code: "AUTH_FAILED",
    });
  }
};

export default authMiddleware;