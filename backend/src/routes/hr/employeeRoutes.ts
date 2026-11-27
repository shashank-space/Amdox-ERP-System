import { Router } from "express";

import authMiddleware from "../../middleware/auth.middleware";

import {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../../controllers/hr/employeeController";

const router = Router();

// ==================================================
// ALL EMPLOYEE ROUTES REQUIRE AUTHENTICATION
// ==================================================

router.use(authMiddleware);

// ==================================================
// GET ALL
// ==================================================

router.get(
  "/",
  getEmployees
);

// ==================================================
// GET ONE
// ==================================================

router.get(
  "/:id",
  getEmployee
);

// ==================================================
// CREATE
// ==================================================

router.post(
  "/",
  createEmployee
);

// ==================================================
// UPDATE
// ==================================================

router.put(
  "/:id",
  updateEmployee
);

// ==================================================
// DELETE
// ==================================================

router.delete(
  "/:id",
  deleteEmployee
);

export default router;