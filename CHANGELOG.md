# Changelog

## 4.0.0

- Rewritten Create Website flow.
- Required GitHub template/source URL in website wizard.
- Real deploy job pipeline: clone, detect runtime, build Docker, run container, Nginx domain proxy, health check, persist metadata.
- Added live job output drawer to Websites page.
- Fixed admin password install issue by avoiding missing process.env.ADMIN_PASS.
- Kept Billing/Subscription removed.
