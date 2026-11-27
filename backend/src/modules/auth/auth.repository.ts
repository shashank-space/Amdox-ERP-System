import User, { IUserDocument } from "./auth.model";

class AuthRepository {
  async findByEmail(email: string): Promise<IUserDocument | null> {
    return User.findOne({ email });
  }

  async createUser(userData: Partial<IUserDocument>): Promise<IUserDocument> {
    return User.create(userData);
  }
}

export default new AuthRepository();