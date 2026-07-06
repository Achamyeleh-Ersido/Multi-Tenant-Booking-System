import { Router } from "express";
import { forgotPassword, login, me, register } from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { loginSchema, registerSchema, validate } from "../utils/validators.js";

const router = Router();
router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.post("/forgot-password", forgotPassword);
router.get("/me", requireAuth, me);
export default router;
