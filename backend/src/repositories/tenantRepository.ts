import User from "../models/User";
import { BaseRepository } from "./baseRepository";

class UserRepository extends BaseRepository<any> {
  constructor() {
    super(User);
  }

  async findByEmail(email: string) {
    return User.findOne({ email });
  }
}

export default new UserRepository();