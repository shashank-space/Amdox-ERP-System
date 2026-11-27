import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";

import AuthRepository from "./auth.repository";
import { IUser } from "./auth.types";

class AuthService {
  async register(userData: IUser) {
    const existingUser = await AuthRepository.findByEmail(userData.email);

    if (existingUser) {
      throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const user = await AuthRepository.createUser({
      ...userData,
      password: hashedPassword,
    });

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: (process.env.JWT_EXPIRES_IN || "7d") as SignOptions["expiresIn"],
      }
    );

    return { user, token };
  }

  async login(email: string, password: string) {
    const user = await AuthRepository.findByEmail(email);

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: (process.env.JWT_EXPIRES_IN || "7d") as SignOptions["expiresIn"],
      }
    );

    const safeUser = {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
    };

    return {
        user: safeUser,
        token,
    };
  }
}

export default new AuthService();