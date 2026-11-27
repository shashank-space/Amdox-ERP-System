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

  async findByProject(projectId: string): Promise<IResource[]> {
    return await Resource.find({ projectId })
      .populate("employeeId");
  }

  async update(
    id: string,
    data: Partial<IResource>
  ): Promise<IResource | null> {
    return await Resource.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
  }

  async delete(id: string): Promise<IResource | null> {
    return await Resource.findByIdAndDelete(id);
  }
}

export default new ResourceRepository();