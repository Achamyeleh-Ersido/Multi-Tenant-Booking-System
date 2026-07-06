import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const schema = z.object({
  PORT: z.coerce.number().default(4000),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(24),
  FRONTEND_URL: z.string().url().default("http://localhost:3000"),
  EMAIL_PROVIDER: z.enum(["console", "resend", "sendgrid"]).default("console"),
  RESEND_API_KEY: z.string().optional(),
  SENDGRID_SMTP_USER: z.string().optional(),
  SENDGRID_SMTP_PASS: z.string().optional(),
  EMAIL_FROM: z.string().default("Bookings <bookings@example.com>")
});

export const env = schema.parse(process.env);
