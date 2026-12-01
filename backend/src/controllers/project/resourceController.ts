import { Request, Response, NextFunction } from "express";
import resourceService from "../../services/project/resourceService";

class ResourceController {
  async getAll(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const tenantId = req.user?.tenantId;
      if (!tenantId) {
        res.status(401).json({
          success: false,
          message: "Authenticated tenant information is missing",
        });
        return;
      }

      const resources = await resourceService.getAllByTenant(tenantId);

      res.status(200).json({
        success: true,
        data: resources,
      });
    } catch (error) {
      next(error);
    }
  }

  async create(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const tenantId = req.user?.tenantId;
      if (!tenantId) {
        res.status(401).json({
          success: false,
          message: "Authenticated tenant information is missing",
        });
        return;
      }

      const resource = await resourceService.assignResource({
        ...req.body,
        tenantId,
      });

      res.status(201).json({
        success: true,
        data: resource,
      });
    } catch (error) {
      next(error);
    }
  }

  async getByProject(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const resources = await resourceService.getProjectResources(
        req.params.projectId
      );

      res.status(200).json({
        success: true,
        data: resources,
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
      const resource = await resourceService.updateResource(
        req.params.id,
        req.body
      );

      res.status(200).json({
        success: true,
        data: resource,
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
      await resourceService.deleteResource(req.params.id);

      res.status(200).json({
        success: true,
        message: "Resource removed successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new ResourceController();
