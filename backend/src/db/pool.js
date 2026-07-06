import pg from "pg";
import { env } from "../config/env.js";

export const pool = new pg.Pool({ connectionString: env.DATABASE_URL });

export async function query(text, params = []) {
  const started = Date.now();
  const result = await pool.query(text, params);
  if (env.NODE_ENV === "development") {
    console.log("sql", { text, durationMs: Date.now() - started, rows: result.rowCount });
  }
  return result;
}
