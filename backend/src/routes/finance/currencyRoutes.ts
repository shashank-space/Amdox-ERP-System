import { Router } from "express";
import {
  getCurrencies,
  createCurrency,
  refreshCurrencies,
} from "../../controllers/finance/currencyController";

const router = Router();

router.get("/", getCurrencies);
router.post("/", createCurrency);
router.put("/", refreshCurrencies);

export default router;
