import bcrypt from "bcryptjs";
import slugify from "slugify";
import { query } from "../db/pool.js";
import { signToken } from "../middleware/auth.js";
import { HttpError, ok } from "../utils/http.js";

export async function register(req, res, next) {
  try {
    const { businessName, businessType, name, email, password } = req.body;
    const slug = slugify(businessName, { lower: true, strict: true });
    const passwordHash = await bcrypt.hash(password, 12);
    const tenantResult = await query(
      "INSERT INTO tenants (name, slug, business_type) VALUES ($1, $2, $3) RETURNING *",
      [businessName, slug, businessType]
    );
    const userResult = await query(
      "INSERT INTO users (tenant_id, name, email, password, role) VALUES ($1, $2, $3, $4, 'owner') RETURNING id, tenant_id, name, email, role",
      [tenantResult.rows[0].id, name, email, passwordHash]
    );
    const user = userResult.rows[0];
    ok(res, { token: signToken(user), user, tenant: tenantResult.rows[0] }, 201);
  } catch (error) {
    if (error.code === "23505") return next(new HttpError(409, "Business slug or email already exists"));
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await query("SELECT id, tenant_id, name, email, password, role FROM users WHERE email = $1", [email]);
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password))) throw new HttpError(401, "Invalid credentials");
    delete user.password;
    ok(res, { token: signToken(user), user });
  } catch (error) {
    next(error);
  }
}

export function forgotPassword(_req, res) {
  ok(res, { message: "If an account exists, a reset email will be sent." });
}

export function me(req, res) {
  ok(res, { user: req.user });
}
