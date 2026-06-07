# Security

- Admin panel is served under `/adminpanel/`, not `/`.
- `/` returns non-indexable response.
- `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet` is added by Nginx and Express.
- Backend defaults to `127.0.0.1:3000`.
- UFW opens 22/80/443 only by default.
- API has login rate limit, session cookies, audit log, and permission middleware.
- Secrets are masked by default and are stored under `/opt/multi-panel-pro/data/secrets.json` with chmod 600.
- File manager is restricted to `/opt/multi-panel-pro/sites/<site>`.
- CyberPanel is optional integration only.
- No Billing or payment data is collected.
