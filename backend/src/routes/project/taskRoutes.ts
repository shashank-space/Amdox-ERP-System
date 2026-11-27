import { Router } from "express";
import taskController from "../../controllers/project/taskController";
import authMiddleware from "../../middleware/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/", taskController.create);

router.get(
  "/project/:projectId",
  taskController.getByProject
);

router.get("/:id", taskController.getById);

router.put("/:id", taskController.update);

router.delete("/:id", taskController.delete);

export default router;