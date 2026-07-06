import { query } from "../db/pool.js";
import { sendBookingConfirmation } from "../services/email.service.js";
import { assertTenant, confirmationCode, ok } from "../utils/http.js";

export async function listBookings(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const { status, staff, service, from, to } = req.query;
    const clauses = ["b.tenant_id = $1"];
    const params = [tenantId];
    if (status) {
      params.push(status);
      clauses.push(`b.status = $${params.length}`);
    }
    if (staff) {
      params.push(staff);
      clauses.push(`b.staff_id = $${params.length}`);
    }
    if (service) {
      params.push(service);
      clauses.push(`b.service_id = $${params.length}`);
    }
    if (from) {
      params.push(from);
      clauses.push(`b.date >= $${params.length}`);
    }
    if (to) {
      params.push(to);
      clauses.push(`b.date <= $${params.length}`);
    }
    const result = await query(
      `SELECT b.*, sv.name AS service_name, st.name AS staff_name
       FROM bookings b
       JOIN services sv ON sv.id = b.service_id
       LEFT JOIN staff st ON st.id = b.staff_id
       WHERE ${clauses.join(" AND ")}
       ORDER BY b.date DESC, b.time_slot DESC`,
      params
    );
    ok(res, result.rows);
  } catch (error) {
    next(error);
  }
}

export async function createBooking(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const booking = await insertBooking(tenantId, req.body);
    await sendBookingConfirmation(booking);
    ok(res, booking, 201);
  } catch (error) {
    next(error);
  }
}

export async function updateBookingStatus(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const result = await query(
      "UPDATE bookings SET status=$1 WHERE id=$2 AND tenant_id=$3 RETURNING *",
      [req.body.status, req.params.id, tenantId]
    );
    ok(res, result.rows[0]);
  } catch (error) {
    next(error);
  }
}

export async function rescheduleBooking(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const result = await query(
      "UPDATE bookings SET date=$1, time_slot=$2, status='pending' WHERE id=$3 AND tenant_id=$4 RETURNING *",
      [req.body.date, req.body.time_slot, req.params.id, tenantId]
    );
    ok(res, result.rows[0]);
  } catch (error) {
    next(error);
  }
}

export async function cancelByCode(req, res, next) {
  try {
    const result = await query(
      "UPDATE bookings SET status='cancelled' WHERE confirmation_code=$1 RETURNING confirmation_code, status",
      [req.params.code]
    );
    ok(res, result.rows[0]);
  } catch (error) {
    next(error);
  }
}

export async function insertBooking(tenantId, body) {
  const { service_id, staff_id, customer_name, customer_email, customer_phone, date, time_slot, notes, status = "pending" } = body;
  const result = await query(
    `INSERT INTO bookings
     (tenant_id, service_id, staff_id, customer_name, customer_email, customer_phone, date, time_slot, status, notes, confirmation_code)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
     RETURNING *`,
    [tenantId, service_id, staff_id, customer_name, customer_email, customer_phone, date, time_slot, status, notes, confirmationCode()]
  );
  return result.rows[0];
}
