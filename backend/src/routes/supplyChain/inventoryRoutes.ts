import { Router } from "express";
import {
  getInventory,
  createInventoryItem,
  getReorderSuggestions,
} from "../../controllers/supplyChain/inventoryController";

const router = Router();

router.get("/", getInventory);

router.post("/", createInventoryItem);

router.get(
  "/reorder-suggestions",
  getReorderSuggestions
);

export default router;