# System Architecture

**English** | [繁體中文](./ARCHITECTURE.zh-TW.md)

This document records the backend architecture decisions that every feature follows.

---

## Technology Choices

| Layer | Choice | Why |
|---|---|---|
| Framework | NestJS 11 (Express adapter) | Clear module boundaries, DI, and the guard/filter/interceptor model |
| Language | TypeScript 5 | Type checking for DTOs and services |
| Database | MongoDB + Mongoose | Flexible document model for menus and orders |
| Auth | JWT (access + refresh) + Passport | Stateless access tokens with refresh token rotation |
| Realtime | Socket.IO via Nest WebSocket gateway | Simple broadcast model that's easy to operate |
| Validation | Joi + class-validator | Validates config at startup and input on every request |
| API Docs | Swagger/OpenAPI | Generated spec with an interactive UI |

---

## Source Structure

All paths below are relative to **`backend/node-api/`** (the NestJS package root).

```text
src/
    main.ts                  # bootstrap, global middleware/pipes, swagger, CORS
    app.module.ts            # module composition + global providers
    common/                  # decorators, guards, filters, interceptors, policies
    config/                  # environment variable validation
    modules/                 # feature modules
    seed/                    # startup and manual seed flow
```

Every feature module uses the same layout:

```text
<feature>/
    dto/                     # request shapes and validation rules
    enums/                   # domain enums
    schemas/                 # mongoose schemas and indexes
    <feature>.controller.ts  # HTTP layer
    <feature>.service.ts     # business logic
    <feature>.module.ts      # dependency wiring
```

---

## Request Pipeline

Request flow (HTTP):

```text
HTTP request
    -> Helmet middleware
    -> CORS policy
    -> JwtAuthGuard (unless @Public)
    -> RolesGuard (when @Roles metadata exists)
    -> ValidationPipe (whitelist + forbidNonWhitelisted + transform)
    -> Controller
    -> Service
    -> TransformInterceptor (success envelope)
    -> HTTP response
```

Error flow:

```text
Any thrown exception
    -> AllExceptionsFilter
    -> normalized error envelope
```

---

## API Response Envelope

### Success
```json
{
  "success": true,
  "data": {}
}
```

### Error
```json
{
  "success": false,
  "error": {
    "code": "BAD_REQUEST",
    "message": "Validation failed",
    "details": []
  }
}
```

---

## Global Providers

Registered globally in `AppModule`:

| Provider Token | Implementation | Purpose |
|---|---|---|
| `APP_GUARD` | `JwtAuthGuard` | Auth required by default |
| `APP_GUARD` | `RolesGuard` | Role hierarchy authorization |
| `APP_FILTER` | `AllExceptionsFilter` | Consistent error response format |
| `APP_INTERCEPTOR` | `TransformInterceptor` | Consistent success response format |

---

## Global Rules

- All endpoints are prefixed with `/api` (`main.ts`).
- Public routes must be explicitly marked with `@Public()`.
- Role requirements must use `@Roles(...)` or `@ManagerOnly()`.
- Every input must be validated by a DTO.
- Business logic stays in service classes; controllers stay thin.

---

## Real-Time Model

- Namespace: `/events`
- Pattern: server-broadcast only (`server.emit`)
- Clients can't send events to the server

See [WEBSOCKET.md](./WEBSOCKET.md) for the complete event catalog.

---

## Configuration

- Environment variables are validated before the app starts.
- A missing required variable stops the app at startup.
- The CORS allowlist comes from `FRONTEND_URL` (comma-separated, whitespace trimmed), plus `http://localhost:4200`.

---

## Keeping This Document Current

If any of these change, update this document in the same PR:

1. Global middleware, guard, filter, or interceptor behavior
2. API envelope shape
3. Module-level boundaries
4. Realtime communication pattern
