import nodemailer from "nodemailer";
import { Resend } from "resend";
import { env } from "../config/env.js";

let resend;
let smtpTransport;

if (env.EMAIL_PROVIDER === "resend" && env.RESEND_API_KEY) resend = new Resend(env.RESEND_API_KEY);
if (env.EMAIL_PROVIDER === "sendgrid" && env.SENDGRID_SMTP_PASS) {
  smtpTransport = nodemailer.createTransport({
    host: "smtp.sendgrid.net",
    port: 587,
    auth: { user: env.SENDGRID_SMTP_USER, pass: env.SENDGRID_SMTP_PASS }
  });
}

export async function sendEmail({ to, subject, html }) {
  if (resend) return resend.emails.send({ from: env.EMAIL_FROM, to, subject, html });
  if (smtpTransport) return smtpTransport.sendMail({ from: env.EMAIL_FROM, to, subject, html });
  console.log("email", { to, subject, html });
  return { id: "console-email" };
}

export async function sendBookingConfirmation(booking) {
  return sendEmail({
    to: booking.customer_email,
    subject: `Booking confirmed: ${booking.confirmation_code}`,
    html: `<p>Your booking is ${booking.status} for ${booking.date} at ${booking.time_slot}.</p><p>Confirmation: <strong>${booking.confirmation_code}</strong></p>`
  });
}
