import { Router } from "express";
import {
  getCurrencies,
  createCurrency,
} from "../../controllers/finance/currencyController";

const router = Router();

router.get("/", getCurrencies);

router.post("/", createCurrency);

export default router;