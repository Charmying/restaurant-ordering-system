# Backend Dependencies

**English** | [繁體中文](./DEPENDENCIES.zh-TW.md)

This document explains why each dependency is here and the rules for adding new ones. The NestJS service declares them in **`backend/node-api/package.json`**; other backends, such as `java-api/`, would keep their own manifests.

---

## Runtime Dependencies

### Platform
- `@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express`
    - framework runtime, DI, and the controller/guard/filter/interceptor building blocks

### Configuration
- `@nestjs/config`
    - typed configuration access in services
- `joi`
    - environment variable validation at startup

### Data Layer
- `@nestjs/mongoose`, `mongoose`
    - schema definitions, model injection, query and aggregation

### Auth
- `@nestjs/jwt`, `@nestjs/passport`, `passport`, `passport-jwt`
    - JWT signing/verification and authentication strategy integration

### Realtime
- `@nestjs/websockets`, `@nestjs/platform-socket.io`, `socket.io`
    - broadcasts server events on the `/events` namespace

### API Documentation
- `@nestjs/swagger`
    - OpenAPI generation and Swagger UI

### Security and Validation
- `bcryptjs`
    - password hashing
- `helmet`
    - HTTP header hardening
- `class-validator`, `class-transformer`
    - DTO validation and request transformation

### Utilities
- `qrcode`
    - QR code images for opening a table
- `uuid`
    - table session tokens
- `reflect-metadata`, `rxjs`
    - required by the NestJS runtime

---

## Development Dependencies

### Toolchain
- `@nestjs/cli`, `@nestjs/schematics`
- `typescript`, `ts-node`, `tsconfig-paths`

### Code Quality
- `eslint`, `@eslint/js`, `typescript-eslint`
- `prettier`, `eslint-config-prettier`, `eslint-plugin-prettier`
- `globals`

### Testing
- `@nestjs/testing`, `jest`, `ts-jest`, `supertest`

### Typings
- `@types/*` packages for runtime libraries and test tooling

---

## Rules for Adding Dependencies

1. Add dependencies only for clear capability gaps, not convenience.
2. Prefer mature, actively maintained libraries.
3. Avoid overlap: don't add a second library for the same job.
4. Keep runtime dependencies few to limit security and upgrade risk.
5. For each new dependency, document:
    - why existing code isn't enough
    - where it is used
    - expected long-term maintenance burden

---

## Upgrade Strategy

1. Upgrade dependencies in small, focused PRs.
2. Run:
    - lint
    - unit tests
    - e2e tests (when endpoint behavior may change)
3. Re-verify:
    - auth flows
    - seed flow
    - WebSocket events
4. Update docs if behavior or configuration changed.
