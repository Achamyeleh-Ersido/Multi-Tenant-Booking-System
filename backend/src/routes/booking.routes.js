import { Router } from "express";
import { createBooking, listBookings, rescheduleBooking, updateBookingStatus } from "../controllers/bookings.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { bookingSchema, validate } from "../utils/validators.js";

const router = Router();
router.use(requireAuth);
router.get("/", listBookings);
router.post("/", validate(bookingSchema), createBooking);
router.patch("/:id/status", updateBookingStatus);
router.patch("/:id/reschedule", rescheduleBooking);
export default router;
