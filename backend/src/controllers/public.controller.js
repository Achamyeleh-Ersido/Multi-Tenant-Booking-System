import { addMinutes, format, isBefore, parseISO } from "date-fns";
import { query } from "../db/pool.js";
import { sendBookingConfirmation } from "../services/email.service.js";
import { HttpError, ok } from "../utils/http.js";
import { insertBooking } from "./bookings.controller.js";

export async function getPublicBusiness(req, res, next) {
  try {
    const tenant = await findTenant(req.params.slug);
    const [services, staff] = await Promise.all([
      query("SELECT id, name, duration, price FROM services WHERE tenant_id=$1 AND is_active=true ORDER BY name", [tenant.id]),
      query("SELECT id, name, role, bio, avatar FROM staff WHERE tenant_id=$1 ORDER BY name", [tenant.id])
    ]);
    ok(res, { business: tenant, services: services.rows, staff: staff.rows });
  } catch (error) {
    next(error);
  }
}

export async function getPublicSlots(req, res, next) {
  try {
    const tenant = await findTenant(req.params.slug);
    const { serviceId, staffId, date } = req.query;
    if (!serviceId || !date) throw new HttpError(422, "serviceId and date are required");
    const selectedDate = parseISO(date);
    if (!tenant.allow_same_day && format(selectedDate, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd")) {
      return ok(res, []);
    }
    if (isBefore(selectedDate, new Date(new Date().toDateString()))) return ok(res, []);
    const service = await query("SELECT duration FROM services WHERE id=$1 AND tenant_id=$2", [serviceId, tenant.id]);
    const duration = service.rows[0]?.duration || 30;
    const params = [tenant.id, Number(format(selectedDate, "i")) % 7];
    const staffClause = staffId ? "AND s.id = $3" : "";
    if (staffId) params.push(staffId);
    const availability = await query(
      `SELECT a.*, s.id AS staff_id FROM availability a JOIN staff s ON s.id=a.staff_id
       WHERE s.tenant_id=$1 AND a.day_of_week=$2 ${staffClause}`,
      params
    );
    const booked = await query("SELECT staff_id, time_slot FROM bookings WHERE tenant_id=$1 AND date=$2 AND status <> 'cancelled'", [
      tenant.id,
      date
    ]);
    const bookedSet = new Set(booked.rows.map((row) => `${row.staff_id}-${String(row.time_slot).slice(0, 5)}`));
    const slots = [];
    for (const row of availability.rows) {
      let cursor = parseISO(`${date}T${row.start_time}`);
      const end = parseISO(`${date}T${row.end_time}`);
      while (addMinutes(cursor, duration) <= end) {
        const time = format(cursor, "HH:mm");
        if (!bookedSet.has(`${row.staff_id}-${time}`)) slots.push({ staff_id: row.staff_id, time });
        cursor = addMinutes(cursor, duration + tenant.buffer_minutes);
      }
    }
    ok(res, slots);
  } catch (error) {
    next(error);
  }
}

export async function createPublicBooking(req, res, next) {
  try {
    const tenant = await findTenant(req.params.slug);
    if (tenant.require_phone && !req.body.customer_phone) throw new HttpError(422, "Phone number is required");
    const booking = await insertBooking(tenant.id, req.body);
    await sendBookingConfirmation(booking);
    ok(res, booking, 201);
  } catch (error) {
    next(error);
  }
}

async function findTenant(slug) {
  const result = await query("SELECT * FROM tenants WHERE slug=$1", [slug]);
  if (!result.rows[0]) throw new HttpError(404, "Business not found");
  return result.rows[0];
}
