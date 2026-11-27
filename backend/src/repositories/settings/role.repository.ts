import Role, { IRole } from "../../models/settings/Role";

class RoleRepository {
  async create(data: Partial<IRole>): Promise<IRole> {
    return await Role.create(data);
  }

  async findAll(): Promise<IRole[]> {
    return await Role.find();
  }

  async findById(id: string): Promise<IRole | null> {
    return await Role.findById(id);
  }

  async findByName(name: string): Promise<IRole | null> {
    return await Role.findOne({ name });
  }

  async update(
    id: string,
    data: Partial<IRole>
  ): Promise<IRole | null> {
    return await Role.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
  }

  async delete(id: string): Promise<IRole | null> {
    return await Role.findByIdAndDelete(id);
  }
}

export default new RoleRepository();