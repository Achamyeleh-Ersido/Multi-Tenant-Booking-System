import { z } from "zod";

export const registerSchema = z.object({
  businessName: z.string().min(2),
  businessType: z.enum(["Restaurant", "Clinic", "Salon", "Gym", "Other"]),
  name: z.string().min(2).default("Business Owner"),
  email: z.string().email(),
  password: z.string().min(8)
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export const serviceSchema = z.object({
  name: z.string().min(2),
  duration: z.coerce.number().int().positive(),
  price: z.coerce.number().nonnegative(),
  is_active: z.boolean().optional()
});

export const staffSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  role: z.string().min(2),
  bio: z.string().optional().nullable(),
  avatar: z.string().url().optional().nullable(),
  serviceIds: z.array(z.string().uuid()).default([])
});

export const bookingSchema = z.object({
  service_id: z.string().uuid(),
  staff_id: z.string().uuid().optional().nullable(),
  customer_name: z.string().min(2),
  customer_email: z.string().email(),
  customer_phone: z.string().optional().nullable(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time_slot: z.string().regex(/^\d{2}:\d{2}/),
  notes: z.string().optional().nullable(),
  status: z.enum(["pending", "confirmed", "cancelled", "completed"]).optional()
});

export const settingsSchema = z.object({
  name: z.string().min(2).optional(),
  address: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  website: z.string().url().optional().nullable(),
  logo_url: z.string().url().optional().nullable(),
  brand_color: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  welcome_message: z.string().optional(),
  require_phone: z.boolean().optional(),
  allow_same_day: z.boolean().optional(),
  notifications_enabled: z.boolean().optional(),
  booking_window_days: z.coerce.number().int().positive().optional(),
  buffer_minutes: z.coerce.number().int().min(0).optional()
});

export const availabilitySchema = z.object({
  staff_id: z.string().uuid(),
  day_of_week: z.coerce.number().int().min(0).max(6),
  start_time: z.string().regex(/^\d{2}:\d{2}/),
  end_time: z.string().regex(/^\d{2}:\d{2}/),
  break_start: z.string().regex(/^\d{2}:\d{2}/).optional().nullable(),
  break_end: z.string().regex(/^\d{2}:\d{2}/).optional().nullable()
});

export function validate(schema) {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return next({ status: 422, message: "Validation failed", details: result.error.flatten() });
    }
    req.body = result.data;
    return next();
  };
}
