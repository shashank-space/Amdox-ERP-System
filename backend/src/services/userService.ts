import userRepository from "../repositories/userRepository";

class UserService {
  async getAllUsers() {
    return userRepository.findAll();
  }

  async getUserById(id: string) {
    return userRepository.findById(id);
  }

  async createUser(data: any) {
    return userRepository.create(data);
  }

  async updateUser(
    id: string,
    data: any
  ) {
    return userRepository.update(id, data);
  }

  async deleteUser(id: string) {
    return userRepository.delete(id);
  }
}

export default new UserService();