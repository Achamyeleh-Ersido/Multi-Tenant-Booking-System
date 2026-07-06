import { Router } from "express";
import { deleteAvailability, listAvailability, saveAvailability } from "../controllers/availability.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { availabilitySchema, validate } from "../utils/validators.js";

const router = Router();
router.use(requireAuth);
router.get("/", listAvailability);
router.post("/", requireRole("owner"), validate(availabilitySchema), saveAvailability);
router.delete("/:id", requireRole("owner"), deleteAvailability);
export default router;
