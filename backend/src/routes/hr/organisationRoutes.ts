import { Router } from "express";
import {
  getOrganisation,
} from "../../controllers/hr/organisationController";

const router = Router();

router.get("/", getOrganisation);

export default router;