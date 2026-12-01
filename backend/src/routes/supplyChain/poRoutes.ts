import { Router } from "express";
import {
  getPOs,
  createPO,
  updatePOStatus,
  deletePO,
} from "../../controllers/supplyChain/poController";

const router = Router();

router.get("/", getPOs);
router.post("/", createPO);
router.patch("/:id/status", updatePOStatus);
router.delete("/:id", deletePO);

export default router;
