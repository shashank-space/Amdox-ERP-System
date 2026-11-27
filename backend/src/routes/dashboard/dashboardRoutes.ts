import { Router } from "express";
import dashboardController from "../../controllers/dashboard/dashboardController";
import authMiddleware from "../../middleware/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/", dashboardController.create);
router.get("/", dashboardController.getAll);
router.get("/:id", dashboardController.getById);
router.put("/:id", dashboardController.update);
router.delete("/:id", dashboardController.delete);

export default router;