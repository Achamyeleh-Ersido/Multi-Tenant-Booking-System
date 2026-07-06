import { query } from "../db/pool.js";
import { assertTenant, ok } from "../utils/http.js";

export async function listAvailability(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const result = await query(
      `SELECT a.*, s.name AS staff_name
       FROM availability a
       JOIN staff s ON s.id = a.staff_id
       WHERE s.tenant_id = $1
       ORDER BY a.day_of_week, a.start_time`,
      [tenantId]
    );
    ok(res, result.rows);
  } catch (error) {
    next(error);
  }
}

export async function saveAvailability(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const { staff_id, day_of_week, start_time, end_time, break_start, break_end } = req.body;
    const result = await query(
      `INSERT INTO availability (staff_id, day_of_week, start_time, end_time, break_start, break_end)
       SELECT id, $2, $3, $4, $5, $6 FROM staff WHERE id=$1 AND tenant_id=$7
       RETURNING *`,
      [staff_id, day_of_week, start_time, end_time, break_start, break_end, tenantId]
    );
    ok(res, result.rows[0], 201);
  } catch (error) {
    next(error);
  }
}

export async function deleteAvailability(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    await query(
      `DELETE FROM availability a USING staff s
       WHERE a.id=$1 AND a.staff_id=s.id AND s.tenant_id=$2`,
      [req.params.id, tenantId]
    );
    ok(res, { deleted: true });
  } catch (error) {
    next(error);
  }
}
