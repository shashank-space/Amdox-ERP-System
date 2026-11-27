import { Router } from "express";
import eventController from "../../controllers/notification/eventController";
import authMiddleware from "../../middleware/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/", eventController.create);

router.get("/", eventController.getAll);

router.get("/pending", eventController.getPending);

router.get("/:id", eventController.getById);

export default router;