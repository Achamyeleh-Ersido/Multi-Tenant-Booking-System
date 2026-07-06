import { query, pool } from "../db/pool.js";
import { assertTenant, ok } from "../utils/http.js";

export async function listStaff(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const result = await query(
      `SELECT s.*, COALESCE(json_agg(json_build_object('id', sv.id, 'name', sv.name)) FILTER (WHERE sv.id IS NOT NULL), '[]') AS services
       FROM staff s
       LEFT JOIN staff_services ss ON ss.staff_id = s.id
       LEFT JOIN services sv ON sv.id = ss.service_id
       WHERE s.tenant_id = $1
       GROUP BY s.id
       ORDER BY s.created_at DESC`,
      [tenantId]
    );
    ok(res, result.rows);
  } catch (error) {
    next(error);
  }
}

export async function upsertStaff(req, res, next) {
  const client = await pool.connect();
  try {
    const tenantId = assertTenant(req);
    const { name, email, role, bio, avatar, serviceIds } = req.body;
    await client.query("BEGIN");
    const result = req.params.id
      ? await client.query(
          "UPDATE staff SET name=$1, email=$2, role=$3, bio=$4, avatar=$5 WHERE id=$6 AND tenant_id=$7 RETURNING *",
          [name, email, role, bio, avatar, req.params.id, tenantId]
        )
      : await client.query(
          "INSERT INTO staff (tenant_id, name, email, role, bio, avatar) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *",
          [tenantId, name, email, role, bio, avatar]
        );
    const staff = result.rows[0];
    await client.query("DELETE FROM staff_services WHERE staff_id=$1", [staff.id]);
    for (const serviceId of serviceIds) {
      await client.query(
        `INSERT INTO staff_services (staff_id, service_id)
         SELECT $1, id FROM services WHERE id=$2 AND tenant_id=$3 ON CONFLICT DO NOTHING`,
        [staff.id, serviceId, tenantId]
      );
    }
    await client.query("COMMIT");
    ok(res, staff, req.params.id ? 200 : 201);
  } catch (error) {
    await client.query("ROLLBACK");
    next(error);
  } finally {
    client.release();
  }
}

export async function deleteStaff(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    await query("DELETE FROM staff WHERE id=$1 AND tenant_id=$2", [req.params.id, tenantId]);
    ok(res, { deleted: true });
  } catch (error) {
    next(error);
  }
}
