import { Request, Response } from "express";
import permissionService from "../../services/settings/permission.service";

class PermissionController {
  async create(req: Request, res: Response) {
    const permission = await permissionService.createPermission(req.body);
    res.status(201).json(permission);
  }

  async getAll(req: Request, res: Response) {
    const permissions = await permissionService.getPermissions();
    res.json(permissions);
  }

  async getById(req: Request, res: Response) {
    const permission = await permissionService.getPermissionById(req.params.id);
    res.json(permission);
  }

  async update(req: Request, res: Response) {
    const permission = await permissionService.updatePermission(
      req.params.id,
      req.body
    );
    res.json(permission);
  }

  async delete(req: Request, res: Response) {
    await permissionService.deletePermission(req.params.id);
    res.json({ message: "Permission deleted successfully" });
  }
}

export default new PermissionController();