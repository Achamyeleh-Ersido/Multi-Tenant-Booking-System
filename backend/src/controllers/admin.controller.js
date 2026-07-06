import { query } from "../db/pool.js";
import { ok } from "../utils/http.js";

export async function platformOverview(_req, res, next) {
  try {
    const [tenants, analytics] = await Promise.all([
      query("SELECT id, name, slug, business_type, plan, created_at FROM tenants ORDER BY created_at DESC"),
      query(
        `SELECT COUNT(*)::int AS businesses,
         (SELECT COUNT(*)::int FROM bookings) AS bookings,
         (SELECT COUNT(*)::int FROM users) AS users`
      )
    ]);
    ok(res, { tenants: tenants.rows, analytics: analytics.rows[0] });
  } catch (error) {
    next(error);
  }
}

export async function updatePlan(req, res, next) {
  try {
    const result = await query("UPDATE tenants SET plan=$1 WHERE id=$2 RETURNING *", [req.body.plan, req.params.id]);
    ok(res, result.rows[0]);
  } catch (error) {
    next(error);
  }
}
