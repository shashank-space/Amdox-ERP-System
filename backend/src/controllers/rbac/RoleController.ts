import { Request, Response } from "express";
import RoleService from "../../services/rbac/RoleService";

class RoleController {
  async create(req: Request, res: Response) {
    const role = await RoleService.create(req.body);
    res.status(201).json(role);
  }

  async getAll(req: Request, res: Response) {
    const roles = await RoleService.getAll();
    res.json(roles);
  }

  async update(req: Request, res: Response) {
    const role = await RoleService.update(
      req.params.id,
      req.body
    );

    res.json(role);
  }

  async delete(req: Request, res: Response) {
    await RoleService.delete(req.params.id);

    res.json({
      message: "Role deleted",
    });
  }
}

export default new RoleController();