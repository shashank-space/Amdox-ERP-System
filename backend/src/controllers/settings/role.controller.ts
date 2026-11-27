import { Request, Response } from "express";
import roleService from "../../services/settings/role.service";

class RoleController {
  async create(req: Request, res: Response) {
    const role = await roleService.createRole(req.body);
    res.status(201).json(role);
  }

  async getAll(req: Request, res: Response) {
    const roles = await roleService.getRoles();
    res.json(roles);
  }

  async getById(req: Request, res: Response) {
    const role = await roleService.getRoleById(req.params.id);
    res.json(role);
  }

  async update(req: Request, res: Response) {
    const role = await roleService.updateRole(req.params.id, req.body);
    res.json(role);
  }

  async delete(req: Request, res: Response) {
    await roleService.deleteRole(req.params.id);
    res.json({ message: "Role deleted successfully" });
  }
}

export default new RoleController();