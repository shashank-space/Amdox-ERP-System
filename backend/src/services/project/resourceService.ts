import { IResource } from "../../models/project/Resource";
import resourceRepository from "../../repositories/project/resourceRepository";
import projectRepository from "../../repositories/project/projectRepository";

class ResourceService {
  async assignResource(data: Partial<IResource>) {
    const project = await projectRepository.findById(
      data.projectId!.toString()
    );

    if (!project) {
      throw new Error("Project not found");
    }

    if (
      !data.allocationPercentage ||
      data.allocationPercentage > 100
    ) {
      throw new Error(
        "Allocation percentage cannot exceed 100%"
      );
    }

    const created = await resourceRepository.create(data);
    return await created.populate([
      { path: "employeeId", select: "firstName lastName designation email" },
      { path: "projectId", select: "name code status" },
    ]);
  }

  async getAllByTenant(tenantId: string) {
    return await resourceRepository.findByTenant(tenantId);
  }

  async getProjectResources(projectId: string) {
    return await resourceRepository.findByProject(projectId);
  }

  async updateResource(
    resourceId: string,
    data: Partial<IResource>
  ) {
    const resource = await resourceRepository.update(
      resourceId,
      data
    );

    if (!resource) {
      throw new Error("Resource not found");
    }

    return resource;
  }

  async deleteResource(resourceId: string) {
    const resource = await resourceRepository.delete(
      resourceId
    );

    if (!resource) {
      throw new Error("Resource not found");
    }

    return resource;
  }
}

export default new ResourceService();
