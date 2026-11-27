import { Router } from "express";
import {
  getVendors,
  createVendor,
} from "../../controllers/supplyChain/vendorController";

const router = Router();

router.get("/", getVendors);

router.post("/", createVendor);

export default router;