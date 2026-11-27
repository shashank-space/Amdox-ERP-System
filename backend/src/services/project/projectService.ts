import {
  IProject,
} from "../../models/project/Project";

import projectRepository from "../../repositories/project/projectRepository";

class ProjectService {
  async createProject(
    data: Partial<IProject>
  ) {
    if (!data.tenantId) {
      throw new Error(
        "Tenant ID is required"
      );
    }

    if (!data.name?.trim()) {
      throw new Error(
        "Project name is required"
      );
    }

    if (!data.startDate) {
      throw new Error(
        "Start date is required"
      );
    }

    if (!data.createdBy) {
      throw new Error(
        "Created by user is required"
      );
    }

    if (!data.code?.trim()) {
      throw new Error(
        "Project code is required"
      );
    }

    const existingProjects =
      await projectRepository.findByTenant(
        data.tenantId.toString()
      );

    const duplicate =
      existingProjects.some(
        (project) =>
          project.code.toUpperCase() ===
          data.code!.toUpperCase()
      );

    if (duplicate) {
      throw new Error(
        "Project code already exists"
      );
    }

    return await projectRepository.create({
      ...data,

      name: data.name.trim(),

      code: data.code
        .trim()
        .toUpperCase(),

      budget: Number(data.budget ?? 0),

      progress: Number(
        data.progress ?? 0
      ),
    });
  }

  async getProjectById(
    projectId: string
  ) {
    if (!projectId) {
      throw new Error(
        "Project ID is required"
      );
    }

    const project =
      await projectRepository.findById(
        projectId
      );

    if (!project) {
      throw new Error(
        "Project not found"
      );
    }

    return project;
  }

  async getProjectsByTenant(
    tenantId: string
  ) {
    if (!tenantId) {
      throw new Error(
        "Tenant ID is required"
      );
    }

    return await projectRepository.findByTenant(
      tenantId
    );
  }

  async updateProject(
    projectId: string,
    data: Partial<IProject>
  ) {
    if (!projectId) {
      throw new Error(
        "Project ID is required"
      );
    }

    const project =
      await projectRepository.update(
        projectId,
        data
      );

    if (!project) {
      throw new Error(
        "Project not found"
      );
    }

    return project;
  }

  async deleteProject(
    projectId: string
  ) {
    if (!projectId) {
      throw new Error(
        "Project ID is required"
      );
    }

    const project =
      await projectRepository.delete(
        projectId
      );

    if (!project) {
      throw new Error(
        "Project not found"
      );
    }

    return project;
  }
}

export default new ProjectService();