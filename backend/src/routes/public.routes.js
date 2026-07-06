import { Router } from "express";
import { cancelByCode } from "../controllers/bookings.controller.js";
import { createPublicBooking, getPublicBusiness, getPublicSlots } from "../controllers/public.controller.js";
import { publicBookingLimiter } from "../middleware/rateLimit.js";
import { bookingSchema, validate } from "../utils/validators.js";

const router = Router();
router.get("/:slug", getPublicBusiness);
router.get("/:slug/slots", getPublicSlots);
router.post("/:slug/bookings", publicBookingLimiter, validate(bookingSchema), createPublicBooking);
router.patch("/cancel/:code", cancelByCode);
export default router;
