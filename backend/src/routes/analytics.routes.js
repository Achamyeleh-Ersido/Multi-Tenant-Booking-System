import { Router } from "express";
import { analytics, overview } from "../controllers/analytics.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);
router.get("/overview", overview);
router.get("/", analytics);
export default router;
