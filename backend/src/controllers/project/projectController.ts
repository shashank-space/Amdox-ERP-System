import {
  Request,
  Response,
  NextFunction,
} from "express";

import projectService from "../../services/project/projectService";

import User from "../../models/User";

class ProjectController {
  async create(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const user = await User.findById(
        req.user.userId
      );

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      if (!user.tenantId) {
        return res.status(400).json({
          success: false,
          message:
            "User is not associated with a tenant",
        });
      }

      const project =
        await projectService.createProject({
          ...req.body,

          tenantId: user.tenantId,

          createdBy: user._id,
        });

      return res.status(201).json({
        success: true,
        message:
          "Project created successfully",
        data: project,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAll(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const user = await User.findById(
        req.user.userId
      );

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      if (!user.tenantId) {
        return res.status(400).json({
          success: false,
          message:
            "User is not associated with a tenant",
        });
      }

      const projects =
        await projectService.getProjectsByTenant(
          user.tenantId.toString()
        );

      return res.json({
        success: true,
        data: projects,
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const project =
        await projectService.getProjectById(
          req.params.id
        );

      return res.json({
        success: true,
        data: project,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const project =
        await projectService.updateProject(
          req.params.id,
          req.body
        );

      return res.json({
        success: true,
        data: project,
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      await projectService.deleteProject(
        req.params.id
      );

      return res.json({
        success: true,
        message:
          "Project deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new ProjectController();