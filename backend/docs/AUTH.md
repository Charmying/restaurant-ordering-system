# Authentication and Authorization

**English** | [繁體中文](./AUTH.zh-TW.md)

The backend uses two JWTs (an access token and a refresh token) and a role hierarchy for authorization.

---

## Design Goals

1. Keep request authentication stateless (access token).
2. Support long sessions with refresh token rotation.
3. Deny API access by default; public routes must opt in.
4. Enforce role rules in one place, through guards and a policy.

---

## Authentication Lifecycle

### Login
`POST /api/auth/login`

- Validates the username and password.
- Checks the password against its bcrypt hash (12 rounds).
- Issues an access token and a refresh token.
- Saves the refresh token on the user record.

### Refresh
`POST /api/auth/refresh`

- Verifies the refresh token's signature.
- Finds the user and checks the token against the stored one.
- Rotates both access and refresh tokens.
- Replaces the stored refresh token.

### Authenticated Request
- `JwtAuthGuard` validates the access token.
- `JwtStrategy` checks that the user still exists.
- `RolesGuard` checks the route's required roles, if any.

### Logout
`POST /api/auth/logout`

- Clears the stored refresh token.
- An issued access token stays valid until it expires.

---

## Token Configuration

| Token | Secret env | Expiry env | Default |
|---|---|---|---|
| Access | `JWT_ACCESS_SECRET` | `JWT_ACCESS_EXPIRES_IN` | `24h` |
| Refresh | `JWT_REFRESH_SECRET` | `JWT_REFRESH_EXPIRES_IN` | `30d` |

Environment validation requires each secret to be at least 32 characters.

---

## JWT Payload

```typescript
interface JwtPayload {
  userId: string;
  username: string;
  role: 'employee' | 'manager' | 'superadmin';
}
```

---

## Authorization Model

Role hierarchy (`ROLE_HIERARCHY`):

- `employee` = 1
- `manager` = 2
- `superadmin` = 3

Policy check:

```text
hasSufficientRole(userRole, requiredRole)
=> ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[requiredRole]
```

---

## Guard Behavior

### `JwtAuthGuard` (global)
- Applies to every route not marked `@Public()`.
- Reads the bearer token from the `Authorization` header.

### `RolesGuard` (global)
- Runs after the auth guard.
- Passes when the route has no `@Roles(...)` metadata.
- Otherwise, the user's role, or a role it outranks, must match at least one required role.

---

## Decorators

- `@Public()` — skips the JWT guard
- `@Roles(...roles)` — the roles a route requires
- `@ManagerOnly()` — shorthand for `@Roles(manager)`
- `@CurrentUser(field?)` — reads the JWT payload or one of its fields

---

## Security Controls

| Control | Implementation |
|---|---|
| Password hashing | bcrypt pre-save hook (12 rounds) |
| Hidden sensitive fields | `password` and `refreshToken` use `select: false` |
| Output sanitization | user schema `toJSON` removes sensitive fields |
| Refresh invalidation | stored refresh token removed on logout |
| Refresh rotation | refresh endpoint issues and stores a new refresh token |
| HTTP header hardening | Helmet middleware |
| CORS | origin allowlist derived from config |

---

## Operational Recommendations

1. Use a short access token lifetime in production.
2. Store strong random secrets in a secrets manager.
3. Rotate JWT secrets during planned maintenance windows.
4. Watch for spikes in 401/403 responses; they can signal an attack.
