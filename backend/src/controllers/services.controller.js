import { query } from "../db/pool.js";
import { assertTenant, ok } from "../utils/http.js";

export async function listServices(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const result = await query("SELECT * FROM services WHERE tenant_id = $1 ORDER BY created_at DESC", [tenantId]);
    ok(res, result.rows);
  } catch (error) {
    next(error);
  }
}

export async function createService(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const { name, duration, price, is_active = true } = req.body;
    const result = await query(
      "INSERT INTO services (tenant_id, name, duration, price, is_active) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [tenantId, name, duration, price, is_active]
    );
    ok(res, result.rows[0], 201);
  } catch (error) {
    next(error);
  }
}

export async function updateService(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const { name, duration, price, is_active = true } = req.body;
    const result = await query(
      "UPDATE services SET name=$1, duration=$2, price=$3, is_active=$4 WHERE id=$5 AND tenant_id=$6 RETURNING *",
      [name, duration, price, is_active, req.params.id, tenantId]
    );
    ok(res, result.rows[0]);
  } catch (error) {
    next(error);
  }
}

export async function deleteService(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    await query("DELETE FROM services WHERE id=$1 AND tenant_id=$2", [req.params.id, tenantId]);
    ok(res, { deleted: true });
  } catch (error) {
    next(error);
  }
}
