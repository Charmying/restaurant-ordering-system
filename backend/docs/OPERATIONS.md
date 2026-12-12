# Operations Runbook

**English** | [繁體中文](./OPERATIONS.zh-TW.md)

Last Verified: 2026-02-17

This runbook covers deploying the backend and responding to incidents.

---

## Service at a Glance

- Runtime: Node.js (NestJS)
- API prefix: `/api`
- Swagger: `/api/docs`
- Realtime namespace: `/events`
- Primary datastore: MongoDB

---

## Pre-Deploy Checklist

1. `npm ci` or `npm install` succeeds.
2. `npm run build` succeeds.
3. Required env vars are present and valid.
4. DB connectivity test passes.
5. Seed settings are reviewed for this environment, especially the superadmin credentials.
6. The previous release's build is available for rollback.

---

## Deploy Procedure

1. Build:
    - `npm run build`
2. Start the service:
    - `npm run start:prod`
3. Check health:
    - `GET /api/health`
4. Check auth:
    - the login and verify endpoints
5. Check one write operation:
    - a create or update in a non-critical area

---

## Post-Deploy Smoke Tests

- The health endpoint returns success.
- Swagger loads, and the main endpoints are listed.
- Login and token refresh work.
- At least one manager-only endpoint enforces auth as expected.
- A WebSocket client can connect to `/events`.

---

## Incident Response

### Severity Levels
- Sev-1: full outage or data integrity risk
- Sev-2: a major feature is down, but a workaround exists
- Sev-3: minor degradation

### First 10 Minutes
1. Confirm current symptoms and blast radius.
2. Freeze non-essential deploys.
3. Check recent deploy and config changes.
4. Check database connectivity and that the auth secrets are valid.
5. Decide between a rollback and a hotfix.

### Common Failure Modes
- **Boot failure**: env validation errors or DB URI issues
- **Spike in auth failures**: invalid JWT secrets, token mismatch, or clock skew
- **Realtime issues**: namespace mismatch (`/events`) or client reconnect loops
- **Data anomalies**: wrong status changes in the order or table lifecycle

---

## Rollback Strategy

1. Roll back to the last known good build.
2. If a config change caused the issue, restore the previous environment variables.
3. Re-run smoke tests.
4. Write down the root cause and add a follow-up to prevent it.

---

## Data Safety Notes

1. `POST /api/orders/reset` is destructive and superadmin-only.
2. `DELETE /api/messages/all` is destructive and superadmin-only.
3. In production, emergency scripts need approval from two people.

---

## Observability Baseline (Recommended)

Metrics to collect, at minimum:

- request rate and latency (by route and method)
- error rate by status code class
- auth failures (401/403)
- WebSocket connection count
- MongoDB operation latency

Logs to keep, at minimum:

- startup config validation outcome
- unhandled exceptions (with stack)
- why auth or permission checks failed, by category (never log secrets)
