import { Router } from "express";
import RoleController from "../../controllers/rbac/RoleController";

const router = Router();

router.post("/", RoleController.create);
router.get("/", RoleController.getAll);
router.put("/:id", RoleController.update);
router.delete("/:id", RoleController.delete);

export default router;