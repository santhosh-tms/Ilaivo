# Security and production deployment notes

This project includes the requested security controls as a starter implementation. Review limitations before accepting real customer orders.

1. **Customer data isolation** — customer order history is filtered by the signed-in customer ID. Public order lookup requires the order code and matching mobile number. Public reviews do not expose customer mobile numbers or account hashes.
2. **30-minute customer password reset** — reset tokens are random, stored as SHA-256 hashes, expire after 30 minutes and are single-use. Configure `PASSWORD_RESET_WEBHOOK` to deliver reset URLs through a trusted email provider. Without it, no reset email is sent. Admin password reset is performed by generating a new scrypt hash and replacing `ADMIN_PASSWORD_HASH` in the server `.env` file.
3. **Validation and sanitization** — request size limits, type/length checks, numeric bounds, mobile/email checks and removal of unsafe control/HTML delimiter characters are applied to customer submissions.
4. **Strict CORS allowlist** — set `CORS_ORIGINS` to comma-separated exact origins. Wildcard origins are not used. Requests without an Origin header are allowed for server-to-server/health checks; CORS is not authentication.
5. **Rate limiting** — API, order, review, login and reset routes have limits. The included limiter is in-memory and per process; use Redis-backed shared rate limiting behind a proxy/load balancer for multi-instance production.
6. **Custom errors and API responses** — APIs return `{ ok, data }` on success and `{ ok:false, error:{code,message} }` on failure. Stack traces and secrets are not sent to clients.
7. **Database indexes** — unique/indexed customer mobile, order code, order code+mobile, customer order history and review chronology indexes are declared in Mongoose schemas. Verify index creation in MongoDB before launch.
8. **Structured logs and alerts** — JSON logs include timestamp, level and event. Set `ALERT_WEBHOOK` to forward API errors to your monitoring/alerting service. Configure log retention and alert thresholds with that provider.
9. **Deployment and rollback** — deploy immutable builds, health-check the candidate, then switch traffic. Keep a rollback build and current database backups. Use backward-compatible schema changes; do not roll back destructive database migrations.

## Production checklist

- Use HTTPS and strong private environment variables.
- Set exact production `CORS_ORIGINS` and `APP_URL`.
- Configure MongoDB Atlas network access, least-privilege credentials, backups and index checks.
- Configure and authenticate the customer password-reset webhook.
- Replace in-memory rate limiting with Redis before scaling horizontally.
- Admin dashboard login uses `ADMIN_EMAIL` plus `ADMIN_PASSWORD_HASH`; its signed token expires after 8 hours. Customer authentication is separate.
- Test health checks, orders, reviews, reset-token expiry, admin access, rate limits and rollback in staging.
- Never claim sample kitchen/menu content is verified production data.
- Checkout records the selected payment preference; a payment gateway is not included.
