import { Router } from "express";
import notificationController from "../../controllers/notification/notificationController";
import authMiddleware from "../../middleware/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/", notificationController.create);

router.get("/", notificationController.getAll);

router.get("/me", notificationController.getMyNotifications);

router.get("/:id", notificationController.getById);

router.patch(
  "/:id/read",
  notificationController.markAsRead
);

router.delete(
  "/:id",
  notificationController.delete
);

export default router;