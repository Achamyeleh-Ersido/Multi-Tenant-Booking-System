export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export function ok(res, data, status = 200) {
  return res.status(status).json({ data });
}

export function assertTenant(req) {
  if (!req.user?.tenant_id) throw new HttpError(403, "Tenant context is required");
  return req.user.tenant_id;
}

export function confirmationCode() {
  return `BK-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}
