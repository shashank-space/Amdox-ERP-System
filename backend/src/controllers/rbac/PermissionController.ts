import { Request, Response } from "express";
import PermissionService from "../../services/rbac/PermissionService";

class PermissionController {
  async create(req: Request, res: Response) {
    const permission = await PermissionService.create(
      req.body
    );

    res.status(201).json(permission);
  }

  async getAll(req: Request, res: Response) {
    const permissions =
      await PermissionService.getAll();

    res.json(permissions);
  }
}

export default new PermissionController();