import { Router } from "express";
import { deleteStaff, listStaff, upsertStaff } from "../controllers/staff.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { staffSchema, validate } from "../utils/validators.js";

const router = Router();
router.use(requireAuth);
router.get("/", listStaff);
router.post("/", requireRole("owner"), validate(staffSchema), upsertStaff);
router.put("/:id", requireRole("owner"), validate(staffSchema), upsertStaff);
router.delete("/:id", requireRole("owner"), deleteStaff);
export default router;
