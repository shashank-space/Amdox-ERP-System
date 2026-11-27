import User from "../models/User";

class AuthRepository {
  async findByEmail(email: string) {
    return User.findOne({ email });
  }

  async findById(id: string) {
    return User.findById(id);
  }

  async create(userData: any) {
    return User.create(userData);
  }

  async update(id: string, data: any) {
    return User.findByIdAndUpdate(id, data, {
      new: true,
    });
  }

  async delete(id: string) {
    return User.findByIdAndDelete(id);
  }
}

export default new AuthRepository();