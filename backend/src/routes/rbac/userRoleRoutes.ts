import { Router } from "express";
import UserRoleController from "../../controllers/rbac/UserRoleController";

const router = Router();

router.post("/", UserRoleController.assign);

router.get(
  "/user/:userId",
  UserRoleController.getUserRoles
);

export default router;