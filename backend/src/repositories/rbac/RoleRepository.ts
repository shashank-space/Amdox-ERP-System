import Role from "../../models/rbac/Role";

class RoleRepository {
  async create(data: any) {
    return Role.create(data);
  }

  async findAll() {
    return Role.find();
  }

  async findById(id: string) {
    return Role.findById(id);
  }

  async findByName(name: string) {
    return Role.findOne({ name });
  }

  async update(id: string, data: any) {
    console.log("Updating Role:", id);
    console.log("Data:", data);

    const role = await Role.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
        runValidators: true,
      }
    );

    console.log("Updated Role:", role);

    return role;
  }
  async delete(id: string) {
    return Role.findByIdAndDelete(id);
  }
}

export default new RoleRepository();