import { Router } from "express";
import { createService, deleteService, listServices, updateService } from "../controllers/services.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { serviceSchema, validate } from "../utils/validators.js";

const router = Router();
router.use(requireAuth);
router.get("/", listServices);
router.post("/", requireRole("owner"), validate(serviceSchema), createService);
router.put("/:id", requireRole("owner"), validate(serviceSchema), updateService);
router.delete("/:id", requireRole("owner"), deleteService);
export default router;
