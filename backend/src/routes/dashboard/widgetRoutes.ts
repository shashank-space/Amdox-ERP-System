import { Router } from "express";
import widgetController from "../../controllers/dashboard/widgetController";
import authMiddleware from "../../middleware/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/", widgetController.create);

router.get(
  "/dashboard/:dashboardId",
  widgetController.getByDashboard
);

router.get("/:id", widgetController.getById);

router.put("/:id", widgetController.update);

router.delete("/:id", widgetController.delete);

export default router;