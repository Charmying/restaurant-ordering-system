# Backend Setup

**English** | [繁體中文](./SETUP.zh-TW.md)

## Monorepo Layout

The runnable NestJS service lives in **`node-api/`** (under the repository `backend/` folder). Run every `npm` command below from that directory:

```bash
cd node-api
```

Environment variables live in `node-api/.env`, and package metadata in `node-api/package.json`.

---

The backend is a NestJS service that exposes:

- REST API under `/api/*`
- Swagger UI at `/api/docs`
- Socket.IO namespace at `/events`

---

## Prerequisites

- Node.js 20.19+ (LTS recommended)
- npm 10+
- A MongoDB instance (local or Atlas)

Recommended:

- `mongosh` for DB diagnostics
- Postman or Insomnia for API testing

---

## Quick Start

### 1. Install dependencies

```bash
cd node-api
npm install
```

### 2. Create the environment file
macOS/Linux:

```bash
cd node-api
cp .env.example .env
```

Windows PowerShell:

```powershell
cd node-api
Copy-Item .env.example .env
```

### 3. Fill in the required variables
At minimum:

- `MONGO_URI`
- `JWT_ACCESS_SECRET` (at least 32 characters)
- `JWT_REFRESH_SECRET` (at least 32 characters)

### 4. Start the development server
```bash
cd node-api
npm run start:dev
```

Default URL: `http://localhost:4000`

Swagger: `http://localhost:4000/api/docs`

---

## Environment Variables

Variables are validated by Joi at startup (`node-api/src/config/env.validation.ts`).
An invalid or missing required value stops the app at startup.

| Variable | Required | Default | Notes |
|---|---|---|---|
| `NODE_ENV` | No | `development` | `development`, `production`, `test` |
| `PORT` | No | `4000` | HTTP listen port |
| `MONGO_URI` | Yes | - | MongoDB connection URI |
| `FRONTEND_URL` | No | `http://localhost:4200` | Allowed CORS origin(s), comma-separated; `http://localhost:4200` is always allowed |
| `JWT_ACCESS_SECRET` | Yes | - | Access token secret, at least 32 characters |
| `JWT_REFRESH_SECRET` | Yes | - | Refresh token secret, at least 32 characters |
| `JWT_ACCESS_EXPIRES_IN` | No | `24h` | Access token TTL |
| `JWT_REFRESH_EXPIRES_IN` | No | `30d` | Refresh token TTL |
| `SUPERADMIN_USERNAME` | No | `Charmy` | Username for the seeded superadmin |
| `SUPERADMIN_PASSWORD` | No | `Charmying` | Password for the seeded superadmin |
| `RESET_SUPERADMIN` | No | `false` | If `true`, resets the existing superadmin's credentials at startup |

---

## Scripts

| Script | Purpose |
|---|---|
| `npm run start` | Start the app |
| `npm run start:dev` | Start in watch mode |
| `npm run start:debug` | Start with the debugger in watch mode |
| `npm run build` | Compile to `dist` |
| `npm run start:prod` | Run the production build |
| `npm run seed` | Run the seed only |
| `npm run lint` | Run ESLint with auto-fix |
| `npm run format` | Format with Prettier |
| `npm test` | Run unit tests |
| `npm run test:watch` | Run unit tests in watch mode |
| `npm run test:cov` | Run unit tests with coverage |
| `npm run test:e2e` | Run end-to-end tests |

---

## Running in Production

```bash
cd node-api
npm run build
npm run start:prod
```

Production checklist:

1. `NODE_ENV=production`
2. Strong JWT secrets are set
3. `MONGO_URI` points to the production cluster
4. `FRONTEND_URL` is set to the production frontend origin(s)

---

## Troubleshooting

### Port Already in Use
Set a different port in `.env`:

```env
PORT=4001
```

### MongoDB Connection Failed
```bash
mongosh "mongodb://localhost:27017/restaurant-ordering"
```

### Environment Validation Failed
Check the startup logs and compare your variables with `node-api/src/config/env.validation.ts`.

### Clean Reinstall
macOS/Linux:

```bash
cd node-api
rm -rf node_modules package-lock.json dist
npm install
```

Windows PowerShell:

```powershell
cd node-api
Remove-Item -Recurse -Force node_modules, dist
Remove-Item -Force package-lock.json
npm install
```
