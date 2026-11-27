import { Router } from "express";
import webhookController from "../../controllers/notification/webhookController";
import authMiddleware from "../../middleware/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/", webhookController.create);

router.get("/", webhookController.getAll);

router.get("/:id", webhookController.getById);

router.put("/:id", webhookController.update);

router.delete("/:id", webhookController.delete);

export default router;