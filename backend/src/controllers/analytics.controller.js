import { query } from "../db/pool.js";
import { assertTenant, ok } from "../utils/http.js";

export async function overview(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const [cards, recent, weekly] = await Promise.all([
      query(
        `SELECT
         COUNT(*) FILTER (WHERE date = CURRENT_DATE) AS total_today,
         COUNT(*) FILTER (WHERE date >= CURRENT_DATE AND status IN ('pending','confirmed')) AS upcoming,
         COUNT(DISTINCT customer_email) AS customers,
         COALESCE(SUM(s.price) FILTER (WHERE date_trunc('month', b.date) = date_trunc('month', CURRENT_DATE)), 0) AS revenue_month
         FROM bookings b JOIN services s ON s.id=b.service_id WHERE b.tenant_id=$1`,
        [tenantId]
      ),
      query(
        `SELECT b.*, s.name AS service_name, st.name AS staff_name FROM bookings b
         JOIN services s ON s.id=b.service_id LEFT JOIN staff st ON st.id=b.staff_id
         WHERE b.tenant_id=$1 ORDER BY b.created_at DESC LIMIT 8`,
        [tenantId]
      ),
      query(
        `SELECT to_char(date, 'Dy') AS day, COUNT(*)::int AS bookings
         FROM bookings WHERE tenant_id=$1 AND date >= CURRENT_DATE - INTERVAL '6 days'
         GROUP BY date ORDER BY date`,
        [tenantId]
      )
    ]);
    ok(res, { cards: cards.rows[0], recent: recent.rows, weekly: weekly.rows });
  } catch (error) {
    next(error);
  }
}

export async function analytics(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const [overTime, services, hours, customers, revenue] = await Promise.all([
      query("SELECT date, COUNT(*)::int AS bookings FROM bookings WHERE tenant_id=$1 GROUP BY date ORDER BY date", [tenantId]),
      query(
        `SELECT s.name, COUNT(b.id)::int AS value FROM services s LEFT JOIN bookings b ON b.service_id=s.id
         WHERE s.tenant_id=$1 GROUP BY s.name ORDER BY value DESC`,
        [tenantId]
      ),
      query(
        `SELECT EXTRACT(HOUR FROM time_slot)::int AS hour, COUNT(*)::int AS bookings
         FROM bookings WHERE tenant_id=$1 GROUP BY hour ORDER BY hour`,
        [tenantId]
      ),
      query(
        `SELECT customer_name, customer_email, COUNT(*)::int AS bookings
         FROM bookings WHERE tenant_id=$1 GROUP BY customer_name, customer_email ORDER BY bookings DESC LIMIT 10`,
        [tenantId]
      ),
      query(
        `SELECT s.name, COALESCE(SUM(s.price),0)::float AS revenue FROM services s
         LEFT JOIN bookings b ON b.service_id=s.id AND b.status <> 'cancelled'
         WHERE s.tenant_id=$1 GROUP BY s.name ORDER BY revenue DESC`,
        [tenantId]
      )
    ]);
    ok(res, { overTime: overTime.rows, services: services.rows, hours: hours.rows, customers: customers.rows, revenue: revenue.rows });
  } catch (error) {
    next(error);
  }
}
