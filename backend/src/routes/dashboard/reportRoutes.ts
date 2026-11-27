import { Router } from "express";

import reportController from "../../controllers/dashboard/reportController";

import authMiddleware from "../../middleware/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.post("/generate", reportController.generate);

router.post("/", reportController.create);

router.get("/", reportController.getAll);

router.get("/:id", reportController.getById);

router.put("/:id", reportController.update);

router.delete("/:id", reportController.delete);

export default router;