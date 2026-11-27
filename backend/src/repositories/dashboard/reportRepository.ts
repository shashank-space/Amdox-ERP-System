import { Router } from "express";

import reportController from "../../controllers/dashboard/reportController";

import authMiddleware from "../../middleware/auth.middleware";

const router = Router();

// All report routes require authentication
router.use(authMiddleware);

// Generate report
// IMPORTANT: this must come before /:id
router.post(
  "/generate",
  reportController.generate
);

// Create report
router.post(
  "/",
  reportController.create
);

// Get all reports
router.get(
  "/",
  reportController.getAll
);

// Get report by ID
router.get(
  "/:id",
  reportController.getById
);

// Update report
router.put(
  "/:id",
  reportController.update
);

// Delete report
router.delete(
  "/:id",
  reportController.delete
);

export default router;