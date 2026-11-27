import { Request, Response } from "express";
import UserRoleService from "../../services/rbac/UserRoleService";

class UserRoleController {
  async assign(req: Request, res: Response) {
    const role =
      await UserRoleService.assignRole(req.body);

    res.status(201).json(role);
  }

  async getUserRoles(
    req: Request,
    res: Response
  ) {
    const roles =
      await UserRoleService.getUserRoles(
        req.params.userId
      );

    res.json(roles);
  }
}

export default new UserRoleController();