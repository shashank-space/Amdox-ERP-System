import { Router } from "express";

import {
  getTenants,
  getTenant,
  getCurrentTenant,
  updateCurrentTenant,
} from "../controllers/tenantController";

import authMiddleware from "../middleware/auth.middleware";

const router = Router();

/* =========================================================
   ALL TENANTS
========================================================= */

router.get(
  "/",
  authMiddleware,
  getTenants
);

/* =========================================================
   CURRENT AUTHENTICATED TENANT
========================================================= */

router.get(
  "/me",
  authMiddleware,
  getCurrentTenant
);

router.put(
  "/me",
  authMiddleware,
  updateCurrentTenant
);

/* =========================================================
   TENANT BY ID
========================================================= */

router.get(
  "/:id",
  authMiddleware,
  getTenant
);

export default router;