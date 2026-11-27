import { IProject } from "../../models/project/Project";
import projectRepository from "../../repositories/project/projectRepository";

class ProjectService {
  async createProject(data: Partial<IProject>) {
    const existingProjects = await projectRepository.findByTenant(
      data.tenantId!.toString()
    );

    const duplicate = existingProjects.find(
      (project) => project.code === data.code
    );

    if (duplicate) {
      throw new Error("Project code already exists");
    }

    return await projectRepository.create(data);
  }

  async getProjectById(projectId: string) {
    const project = await projectRepository.findById(projectId);

    if (!project) {
      throw new Error("Project not found");
    }

    return project;
  }

  async getProjectsByTenant(tenantId: string) {
    return await projectRepository.findByTenant(tenantId);
  }

  async updateProject(
    projectId: string,
    data: Partial<IProject>
  ) {
    const project = await projectRepository.update(
      projectId,
      data
    );

    if (!project) {
      throw new Error("Project not found");
    }

    return project;
  }

  async deleteProject(projectId: string) {
    const project = await projectRepository.delete(projectId);

    if (!project) {
      throw new Error("Project not found");
    }

    return project;
  }
}

export default new ProjectService();