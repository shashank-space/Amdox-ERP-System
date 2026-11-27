import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

class AuthService {
  async hashPassword(password: string) {
    return bcrypt.hash(password, 10);
  }

  async comparePassword(
    password: string,
    hash: string
  ) {
    return bcrypt.compare(password, hash);
  }

  generateToken(userId: string) {
    return jwt.sign(
      { userId },
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" }
    );
  }
}

export default new AuthService();