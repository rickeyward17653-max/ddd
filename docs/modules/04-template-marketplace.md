# Template Marketplace

## Goal

Template Marketplace is implemented as a first-class module in Multi Panel Pro Website v3. It exposes backend route, service, UI page/component, audit trail, and job integration where needed.

## Production behavior

- Validate all user input before shell execution.
- Long-running work must return a job id.
- UI must show loading, toast/output drawer, and refresh state after completion.
- Runtime data lives under `/opt/multi-panel-pro/data`.
- Dangerous actions require confirmation and audit log.

## API checklist

- List endpoint
- Detail endpoint
- Create/update endpoint
- Delete endpoint where safe
- Job endpoint for long tasks
- Logs endpoint where relevant

## QA checklist

- Fresh install on Ubuntu 24.04
- Authenticated request only
- Invalid payload rejected
- Runtime data preserved across update
- No billing/subscription coupling
