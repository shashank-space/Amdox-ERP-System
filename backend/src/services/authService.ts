import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Types } from "mongoose";

import Tenant from "../models/Tenant";
import User from "../models/User";
import { AppError } from "../utils/errors";

interface RegisterData {
  firstName: string;
  lastName?: string;
  email: string;
  password: string;
  tenantId?: string;
  companyName?: string;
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

const sanitizeUser = (user: InstanceType<typeof User>) => {
  const userObj =
    typeof user.toObject === "function" ? user.toObject() : { ...user };
  const { password: _removed, ...safeUser } = userObj as Record<string, unknown>;
  void _removed;
  return safeUser;
};

class AuthService {
  // ==================================================
  // RESOLVE OR CREATE DEFAULT TENANT
  // ==================================================

  private async getOrCreateDefaultTenant(): Promise<Types.ObjectId> {
    let tenant = await Tenant.findOne({ companyCode: "AMDOX" });

    if (!tenant) {
      tenant = await Tenant.findOne({ status: "active" }).sort({
        createdAt: 1,
      });
    }

    if (!tenant) {
      tenant = await Tenant.create({
        companyName: "Amdox",
        companyCode: "AMDOX",
        status: "active",
      });
    }

    return tenant._id as Types.ObjectId;
  }

  private async resolveRegistrationTenant(
    tenantId?: string,
    companyName?: string
  ): Promise<{ resolvedTenantId: Types.ObjectId; createdNewTenant: boolean }> {
    const trimmedTenantId = tenantId?.trim();

    if (trimmedTenantId) {
      if (!Types.ObjectId.isValid(trimmedTenantId)) {
        throw new AppError("Invalid Tenant ID", 400);
      }

      const existingTenant = await Tenant.findById(trimmedTenantId);
      if (!existingTenant) {
        throw new AppError("Tenant not found", 404);
      }

      return {
        resolvedTenantId: existingTenant._id as Types.ObjectId,
        createdNewTenant: false,
      };
    }

    const trimmedCompany = companyName?.trim();
    if (trimmedCompany) {
      const normalizedCode = trimmedCompany
        .toUpperCase()
        .replace(/[^A-Z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "")
        .slice(0, 24);

      const existingByName = await Tenant.findOne({
        companyName: {
          $regex: new RegExp(
            `^${trimmedCompany.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
            "i"
          ),
        },
      });

      if (existingByName) {
        return {
          resolvedTenantId: existingByName._id as Types.ObjectId,
          createdNewTenant: false,
        };
      }

      const uniqueCode = normalizedCode
        ? `${normalizedCode}_${Date.now().toString().slice(-4)}`
        : undefined;

      const createdTenant = await Tenant.create({
        companyName: trimmedCompany,
        ...(uniqueCode ? { companyCode: uniqueCode } : {}),
        status: "active",
      });

      return {
        resolvedTenantId: createdTenant._id as Types.ObjectId,
        createdNewTenant: true,
      };
    }

    const defaultTenantId = await this.getOrCreateDefaultTenant();
    return {
      resolvedTenantId: defaultTenantId,
      createdNewTenant: false,
    };
  }

  // ==================================================
  // REGISTER
  // ==================================================

  async register(data: RegisterData) {
    const {
      firstName,
      lastName,
      email,
      password,
      tenantId,
      companyName,
      role,
    } = data;

    if (!firstName?.trim() || !email?.trim() || !password) {
      throw new AppError(
        "First name, email, and password are required",
        400
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: {
        $regex: new RegExp(
          `^${normalizedEmail.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
          "i"
        ),
      },
    });

    if (existingUser) {
      throw new AppError("User already exists", 409);
    }

    const { resolvedTenantId, createdNewTenant } =
      await this.resolveRegistrationTenant(tenantId, companyName);

    const hashedPassword = await bcrypt.hash(password, 10);

    const assignedRole =
      role || (createdNewTenant ? "tenant_admin" : "employee");

    const user = await User.create({
      firstName: firstName.trim(),
      lastName: lastName?.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      tenantId: resolvedTenantId,
      role: assignedRole,
    });

    const token = this.generateToken({
      _id: user._id,
      tenantId: user.tenantId,
      role: user.role,
      email: user.email,
    });

    return {
      token,
      user: sanitizeUser(user),
    };
  }

  // ==================================================
  // LOGIN
  // ==================================================

  async login(data: LoginData) {
    const { email, password } = data;

    if (!email?.trim() || !password) {
      throw new AppError("Email and password are required", 400);
    }

    const normalizedEmail = email.toLowerCase().trim();

    let user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      user = await User.findOne({
        email: {
          $regex: new RegExp(
            `^${normalizedEmail.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
            "i"
          ),
        },
      });
    }

    if (!user || !user.password) {
      throw new AppError("Invalid credentials", 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new AppError("Invalid credentials", 401);
    }

    if (!user.tenantId) {
      user.tenantId = await this.getOrCreateDefaultTenant();
      await user.save();
    }

    const token = this.generateToken({
      _id: user._id,
      tenantId: user.tenantId,
      role: user.role,
      email: user.email,
    });

    return {
      token,
      user: sanitizeUser(user),
    };
  }

  // ==================================================
  // GENERATE TOKEN
  // ==================================================

  generateToken(user: TokenUser): string {
    if (!user.tenantId) {
      throw new AppError("Cannot generate token: tenant ID is missing", 400);
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new AppError("JWT_SECRET is not configured", 500);
    }

    const payload = {
      userId: user._id.toString(),
      tenantId: user.tenantId.toString(),
      role: user.role || "employee",
      email: user.email || "",
    };

    return jwt.sign(payload, secret, {
      expiresIn: "1d",
    });
  }
}

export default new AuthService();
