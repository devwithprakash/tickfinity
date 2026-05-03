import { Router } from "express";
import { getAllCheckboxes } from "../controllers/checkbox.controller.js";

const router = Router();

router.get("/", getAllCheckboxes);

export default router;
