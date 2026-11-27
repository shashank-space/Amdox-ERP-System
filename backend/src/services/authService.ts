import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {
  Types,
} from "mongoose";

import User from "../models/User";

interface RegisterData {
  firstName: string;
  lastName?: string;
  email: string;
  password: string;
  tenantId?: string;
  role?: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface TokenUser {
  _id: Types.ObjectId;
  tenantId?: Types.ObjectId;
  role?: string;
  email?: string;
}

class AuthService {
  // ==================================================
  // REGISTER
  // ==================================================

  async register(
    data: RegisterData
  ) {
    const {
      firstName,
      lastName,
      email,
      password,
      tenantId,
      role,
    } = data;

    const normalizedEmail =
      email
        .toLowerCase()
        .trim();

    if (!tenantId) {
      throw new Error(
        "Tenant ID is required when registering a user"
      );
    }

    if (
      !Types.ObjectId.isValid(
        tenantId
      )
    ) {
      throw new Error(
        "Invalid Tenant ID"
      );
    }

    const existingUser =
      await User.findOne({
        email:
          normalizedEmail,
      });

    if (existingUser) {
      throw new Error(
        "User already exists"
      );
    }

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    const user =
      await User.create({
        firstName,

        lastName,

        email:
          normalizedEmail,

        password:
          hashedPassword,

        tenantId:
          new Types.ObjectId(
            tenantId
          ),

        role:
          role ||
          "employee",
      });

    const token =
      this.generateToken({
        _id:
          user._id,

        tenantId:
          user.tenantId,

        role:
          user.role,

        email:
          user.email,
      });

    return {
      token,
      user,
    };
  }

  // ==================================================
  // LOGIN
  // ==================================================

  async login(
    data: LoginData
  ) {
    const {
      email,
      password,
    } = data;

    const normalizedEmail =
      email
        .toLowerCase()
        .trim();

    const user =
      await User.findOne({
        email:
          normalizedEmail,
      });

    if (!user) {
      throw new Error(
        "Invalid credentials"
      );
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      throw new Error(
        "Invalid credentials"
      );
    }

    if (!user.tenantId) {
      throw new Error(
        "User is not assigned to a tenant. Please contact your administrator."
      );
    }

    const token =
      this.generateToken({
        _id:
          user._id,

        tenantId:
          user.tenantId,

        role:
          user.role,

        email:
          user.email,
      });

    return {
      token,
      user,
    };
  }

  // ==================================================
  // GENERATE TOKEN
  // ==================================================

  generateToken(
    user: TokenUser
  ): string {
    if (!user.tenantId) {
      throw new Error(
        "Cannot generate token: tenant ID is missing"
      );
    }

    const secret =
      process.env.JWT_SECRET;

    if (!secret) {
      throw new Error(
        "JWT_SECRET is not configured"
      );
    }

    const payload = {
      userId:
        user._id.toString(),

      tenantId:
        user.tenantId.toString(),

      role:
        user.role ||
        "employee",

      email:
        user.email ||
        "",
    };

    return jwt.sign(
      payload,
      secret,
      {
        expiresIn:
          "1d",
      }
    );
  }
}

export default new AuthService();