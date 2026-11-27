import { Router } from "express";

import authMiddleware from "../../middleware/auth.middleware";

import {
  getInventory,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
  getReorderSuggestions,
} from "../../controllers/supplyChain/inventoryController";

const router = Router();

/* =========================================================
   INVENTORY ROUTES
   ALL ROUTES REQUIRE AUTHENTICATION
========================================================= */

/*
 * GET inventory
 *
 * GET /api/supply-chain/inventory
 */
router.get(
  "/",
  authMiddleware,
  getInventory
);

/*
 * CREATE inventory item
 *
 * POST /api/supply-chain/inventory
 */
router.post(
  "/",
  authMiddleware,
  createInventoryItem
);

/*
 * REORDER SUGGESTIONS
 *
 * IMPORTANT:
 * This must be BEFORE /:id.
 *
 * Otherwise Express can interpret:
 *
 * /reorder-suggestions
 *
 * as:
 *
 * /:id
 */
router.get(
  "/reorder-suggestions",
  authMiddleware,
  getReorderSuggestions
);

/*
 * UPDATE inventory item
 *
 * PUT /api/supply-chain/inventory/:id
 */
router.put(
  "/:id",
  authMiddleware,
  updateInventoryItem
);

/*
 * DELETE inventory item
 *
 * DELETE /api/supply-chain/inventory/:id
 */
router.delete(
  "/:id",
  authMiddleware,
  deleteInventoryItem
);

export default router;