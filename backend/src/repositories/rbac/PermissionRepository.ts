import Permission from "../../models/rbac/Permission";

class PermissionRepository {
  async create(data: any) {
    return Permission.create(data);
  }

  async findAll() {
    return Permission.find();
  }

  async findById(id: string) {
    return Permission.findById(id);
  }

  async findByName(name: string) {
    return Permission.findOne({ name });
  }

  async update(id: string, data: any) {
    return Permission.findByIdAndUpdate(
      id,
      data,
      { new: true }
    );
  }

  async delete(id: string) {
    return Permission.findByIdAndDelete(id);
  }
}

export default new PermissionRepository();