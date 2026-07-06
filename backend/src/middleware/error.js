export function notFound(req, _res, next) {
  next({ status: 404, message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, _req, res, _next) {
  const status = err.status || 500;
  const message = err.message || "Internal server error";
  if (status >= 500) console.error(err);
  res.status(status).json({ error: { message, details: err.details } });
}
