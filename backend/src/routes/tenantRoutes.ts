import { Router } from "express";
import {
  getTenants,
  getTenant
} from "../controllers/tenantController";

import authMiddleware from "../middleware/auth.middleware";

const router = Router();

router.get(
  "/",
  authMiddleware,
  getTenants
);

router.get(
  "/:id",
  authMiddleware,
  getTenant
);

export default router;