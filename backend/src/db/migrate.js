import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pool } from "./pool.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const sql = await readFile(join(__dirname, "schema.sql"), "utf8");

await pool.query(sql);
await pool.end();
console.log("Database migration complete");
