import { Router } from "express";
import permissionController from "../../controllers/settings/permission.controller";

const router = Router();

router.post("/", permissionController.create);
router.get("/", permissionController.getAll);
router.get("/:id", permissionController.getById);
router.put("/:id", permissionController.update);
router.delete("/:id", permissionController.delete);

export default router;