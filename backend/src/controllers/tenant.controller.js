import { query } from "../db/pool.js";
import { HttpError, assertTenant, ok } from "../utils/http.js";

export async function getTenant(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const result = await query("SELECT * FROM tenants WHERE id = $1", [tenantId]);
    ok(res, result.rows[0]);
  } catch (error) {
    next(error);
  }
}

export async function updateTenant(req, res, next) {
  try {
    const tenantId = assertTenant(req);
    const allowed = Object.keys(req.body);
    if (allowed.length === 0) throw new HttpError(422, "At least one setting is required");
    const values = Object.values(req.body);
    const assignments = allowed.map((key, index) => `${key} = $${index + 1}`).join(", ");
    const result = await query(`UPDATE tenants SET ${assignments} WHERE id = $${values.length + 1} RETURNING *`, [
      ...values,
      tenantId
    ]);
    ok(res, result.rows[0]);
  } catch (error) {
    next(error);
  }
}
