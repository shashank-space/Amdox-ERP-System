import { Router } from "express";
import resourceController from "../../controllers/project/resourceController";
import authMiddleware from "../../middleware/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/", resourceController.create);

router.get(
  "/project/:projectId",
  resourceController.getByProject
);

router.put("/:id", resourceController.update);

router.delete("/:id", resourceController.delete);

export default router;