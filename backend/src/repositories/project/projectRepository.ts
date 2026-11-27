import Project, { IProject } from "../../models/project/Project";

export class ProjectRepository {
  async create(data: Partial<IProject>): Promise<IProject> {
    return await Project.create(data);
  }

  async findById(id: string): Promise<IProject | null> {
    return await Project.findById(id);
  }

  async findByTenant(tenantId: string): Promise<IProject[]> {
    return await Project.find({ tenantId })
      .populate("managerId")
      .sort({ createdAt: -1 });
  }

  async update(
    id: string,
    data: Partial<IProject>
  ): Promise<IProject | null> {
    return await Project.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
  }

  async delete(id: string): Promise<IProject | null> {
    return await Project.findByIdAndDelete(id);
  }
}

export default new ProjectRepository();