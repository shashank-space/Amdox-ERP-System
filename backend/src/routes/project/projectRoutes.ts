import { Router } from "express";
import projectController from "../../controllers/project/projectController";
import authMiddleware from "../../middleware/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/", projectController.create);
router.get("/", projectController.getAll);
router.get("/:id", projectController.getById);
router.put("/:id", projectController.update);
router.delete("/:id", projectController.delete);

export default router;