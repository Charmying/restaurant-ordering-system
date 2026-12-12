# Backend Overview

**English** | [繁體中文](./README.zh-TW.md)

This folder holds the HTTP and real-time services. The current service is **`node-api/`** (NestJS + MongoDB); other services, such as `java-api/`, can sit next to it later.

---

## Documentation

| Location | Contents |
|----------|----------|
| [`docs/`](./docs/README.md) | Engineering docs for **node-api** (API, database, auth, WebSocket, operations); other services keep their own docs and are linked from here |
| [`node-api/README.md`](./node-api/README.md) | NestJS package overview and quick start |

All commands in `docs/SETUP.md` assume the working directory is **`node-api/`** unless noted otherwise.

---

## Quick Start (Node API)

```bash
cd node-api
npm install
cp .env.example .env
# Edit .env
npm run start:dev
```

See [`docs/SETUP.md`](./docs/SETUP.md) for details.
