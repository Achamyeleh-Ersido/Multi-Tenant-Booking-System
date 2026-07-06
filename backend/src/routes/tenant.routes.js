import { Router } from "express";
import { getTenant, updateTenant } from "../controllers/tenant.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { settingsSchema, validate } from "../utils/validators.js";

const router = Router();
router.use(requireAuth);
router.get("/me", getTenant);
router.patch("/me", requireRole("owner"), validate(settingsSchema), updateTenant);
export default router;
