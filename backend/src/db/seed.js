import bcrypt from "bcryptjs";
import { pool } from "./pool.js";

const password = await bcrypt.hash("password123", 12);

const { rows: tenants } = await pool.query(
  `INSERT INTO tenants (name, slug, business_type, plan, address, phone, website)
   VALUES ('Northstar Clinic', 'northstar-clinic', 'Clinic', 'pro', '12 Wellness Ave', '+1 555 0100', 'https://northstar.example')
   ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
   RETURNING id`
);

const tenantId = tenants[0].id;

await pool.query(
  `INSERT INTO users (tenant_id, name, email, password, role)
   VALUES ($1, 'Maya Owner', 'owner@example.com', $2, 'owner')
   ON CONFLICT (email) DO NOTHING`,
  [tenantId, password]
);

const serviceResult = await pool.query(
  `INSERT INTO services (tenant_id, name, duration, price)
   VALUES ($1, 'Initial Consultation', 60, 120), ($1, 'Follow-up Visit', 30, 65)
   RETURNING id`,
  [tenantId]
);

const staffResult = await pool.query(
  `INSERT INTO staff (tenant_id, name, email, role, bio)
   VALUES ($1, 'Dr. Lena Ortiz', 'lena@example.com', 'Physician', 'Preventive care and family medicine')
   RETURNING id`,
  [tenantId]
);

for (const service of serviceResult.rows) {
  await pool.query("INSERT INTO staff_services (staff_id, service_id) VALUES ($1, $2) ON CONFLICT DO NOTHING", [
    staffResult.rows[0].id,
    service.id
  ]);
}

for (let day = 1; day <= 5; day += 1) {
  await pool.query(
    `INSERT INTO availability (staff_id, day_of_week, start_time, end_time, break_start, break_end)
     VALUES ($1, $2, '09:00', '17:00', '12:30', '13:30')`,
    [staffResult.rows[0].id, day]
  );
}

await pool.end();
console.log("Seed complete. Login with owner@example.com / password123");
