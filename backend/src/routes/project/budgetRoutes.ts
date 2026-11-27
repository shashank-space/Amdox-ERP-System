import { Router } from "express";
import budgetController from "../../controllers/project/budgetController";
import authMiddleware from "../../middleware/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/", budgetController.create);

router.get(
  "/project/:projectId",
  budgetController.getByProject
);

router.get(
  "/utilization/:projectId",
  budgetController.getUtilization
);

router.put("/:id", budgetController.update);

router.delete("/:id", budgetController.delete);

export default router;