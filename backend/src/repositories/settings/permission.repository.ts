import Permission, { IPermission } from "../../models/settings/Permission";

class PermissionRepository {
  async create(data: Partial<IPermission>): Promise<IPermission> {
    return await Permission.create(data);
  }

  async findAll(): Promise<IPermission[]> {
    return await Permission.find();
  }

  async findById(id: string): Promise<IPermission | null> {
    return await Permission.findById(id);
  }

  async findByName(name: string): Promise<IPermission | null> {
    return await Permission.findOne({ name });
  }

  async update(
    id: string,
    data: Partial<IPermission>
  ): Promise<IPermission | null> {
    return await Permission.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
  }

  async delete(id: string): Promise<IPermission | null> {
    return await Permission.findByIdAndDelete(id);
  }
}

export default new PermissionRepository();