import { Router } from "express";
import PermissionController from "../../controllers/rbac/PermissionController";

const router = Router();

router.post("/", PermissionController.create);
router.get("/", PermissionController.getAll);

export default router;