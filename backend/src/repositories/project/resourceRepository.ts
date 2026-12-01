import Resource, {
  IResource,
} from "../../models/project/Resource";

export class ResourceRepository {
  async create(data: Partial<IResource>): Promise<IResource> {
    return await Resource.create(data);
  }

  async findById(id: string): Promise<IResource | null> {
    return await Resource.findById(id);
  }

  async findByTenant(tenantId: string): Promise<IResource[]> {
    return await Resource.find({ tenantId })
      .populate("employeeId", "firstName lastName designation email")
      .populate("projectId", "name code status")
      .sort({ createdAt: -1 });
  }

  async findByProject(projectId: string): Promise<IResource[]> {
    return await Resource.find({ projectId })
      .populate("employeeId", "firstName lastName designation email")
      .populate("projectId", "name code status")
      .sort({ createdAt: -1 });
  }

  async update(
    id: string,
    data: Partial<IResource>
  ): Promise<IResource | null> {
    return await Resource.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    })
      .populate("employeeId", "firstName lastName designation email")
      .populate("projectId", "name code status");
  }

  async delete(id: string): Promise<IResource | null> {
    return await Resource.findByIdAndDelete(id);
  }
}

export default new ResourceRepository();
