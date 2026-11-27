import {
  Router,
  RequestHandler,
} from "express";

import dashboardController from "../../controllers/dashboard/dashboardController";

import authMiddleware from "../../middleware/auth.middleware";

const router = Router();

// All dashboard routes require authentication
router.use(
  authMiddleware as RequestHandler
);

// --------------------------------------------------
// POST /api/dashboard
// --------------------------------------------------

router.post(
  "/",
  (req, res, next) =>
    dashboardController.create(
      req,
      res,
      next
    )
);

// --------------------------------------------------
// GET /api/dashboard/overview
// --------------------------------------------------

router.get(
  "/overview",
  (req, res, next) =>
    dashboardController.getOverview(
      req,
      res,
      next
    )
);

// --------------------------------------------------
// GET /api/dashboard
// --------------------------------------------------

router.get(
  "/",
  (req, res, next) =>
    dashboardController.getAll(
      req,
      res,
      next
    )
);

// --------------------------------------------------
// GET /api/dashboard/:id
// --------------------------------------------------

router.get(
  "/:id",
  (req, res, next) =>
    dashboardController.getById(
      req,
      res,
      next
    )
);

// --------------------------------------------------
// PUT /api/dashboard/:id
// --------------------------------------------------

router.put(
  "/:id",
  (req, res, next) =>
    dashboardController.update(
      req,
      res,
      next
    )
);

// --------------------------------------------------
// DELETE /api/dashboard/:id
// --------------------------------------------------

router.delete(
  "/:id",
  (req, res, next) =>
    dashboardController.delete(
      req,
      res,
      next
    )
);

export default router;