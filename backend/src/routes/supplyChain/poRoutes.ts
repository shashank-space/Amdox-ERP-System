import { Router } from "express";
import {
  getPOs,
  createPO,
} from "../../controllers/supplyChain/poController";

const router = Router();

router.get("/", getPOs);

router.post("/", createPO);

export default router;