import { Router } from "express";
import { platformOverview, updatePlan } from "../controllers/admin.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth, requireRole("super_admin"));
router.get("/overview", platformOverview);
router.patch("/tenants/:id/plan", updatePlan);
export default router;
