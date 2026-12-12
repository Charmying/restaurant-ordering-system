# Backend Documentation

**English** | [繁體中文](./README.zh-TW.md)

## Scope

This folder documents the **`node-api/`** service (NestJS, MongoDB, Socket.IO). It is the engineering reference for **this codebase**, not a language-neutral spec for future backends.

When you add **`java-api/`**, **`python-api/`**, or similar, create **`java-api/docs/`** (or the equivalent) for that stack's setup, structure, and dependencies. Link it from **[`../README.md`](../README.md)**, and optionally from here. If several services must implement the **same HTTP or real-time contract**, keep the **contract** itself in the repository root **`docs/`** (for example, an OpenAPI file or an event list), and keep each `*/docs` to **implementation notes** for that service.

---

## 📚 Document Index

### 🚀 Getting Started
- [**Backend Setup**](./SETUP.md) — Local development environment, environment variables, and troubleshooting
- [**Backend Dependencies**](./DEPENDENCIES.md) — Why each runtime and development dependency is used

### 🏗️ Architecture & Design
- [**System Architecture**](./ARCHITECTURE.md) — System design, module boundaries, and architectural patterns
- [**Database Design**](./DATABASE.md) — Schemas, indexes, and status lifecycles

### 🔌 API & Integration
- [**API Reference**](./API.md) — Response format, access rules, and every endpoint
- [**Authentication and Authorization**](./AUTH.md) — Login and token flows, and role-based access control
- [**WebSocket Events**](./WEBSOCKET.md) — Real-time events and their payloads

### 🌱 Data Management
- [**Database Seeding**](./SEED.md) — What gets seeded at startup, and how to run the seed manually

### 🚀 Operations & Deployment
- [**Operations Runbook**](./OPERATIONS.md) — Deployment, incident handling, and monitoring

---

## 🔍 Quick Navigation by Role

### For Backend Developers
1. [Backend Setup](./SETUP.md) — Get your development environment running
2. [System Architecture](./ARCHITECTURE.md) — Understand the system design
3. [API Reference](./API.md) — Learn the API conventions
4. [Database Design](./DATABASE.md) — Understand data models and relationships

### For Frontend Developers
1. [API Reference](./API.md) — Understand available endpoints and data formats
2. [Authentication and Authorization](./AUTH.md) — Learn authentication flows and token handling
3. [WebSocket Events](./WEBSOCKET.md) — Implement real-time features
4. [System Architecture](./ARCHITECTURE.md) — Understand backend patterns

### For DevOps Engineers
1. [Operations Runbook](./OPERATIONS.md) — Deployment and production procedures
2. [Backend Setup](./SETUP.md) — Environment configuration and requirements
3. [Backend Dependencies](./DEPENDENCIES.md) — Package requirements and versions
4. [Database Design](./DATABASE.md) — Collections and indexes

### For QA Engineers
1. [API Reference](./API.md) — Endpoints and rules to test against
2. [Authentication and Authorization](./AUTH.md) — Roles and access rules to verify
3. [Database Seeding](./SEED.md) — Default account and starting data
4. [Backend Setup](./SETUP.md) — Commands for running the tests

---

## 📖 Documentation Principles

- **Kept Current** — Docs are updated along with the code
- **Practical Examples** — Code snippets and real-world usage
- **Linked** — Related docs link to each other
- **Accurate Versions** — Versions in the docs match the code

---

## 🔗 Related Documentation

### System-Level Documentation
- [System Documentation](../../docs/README.md) — Documentation shared by the frontend and backend
- [Color System](../../docs/color-system.md) — Design tokens and UI guidelines
- [i18n Naming Conventions](../../docs/architecture/i18n-naming.md) — How translation keys are named

### Frontend Documentation
- [Frontend Overview](../../frontend/README.md) — Index of frontend apps
- [Frontend Setup](../../frontend/docs/SETUP.md) — Frontend development setup
- [Frontend Dependencies](../../frontend/docs/DEPENDENCIES.md) — Why each frontend package is used

### External References
- [NestJS Documentation](https://docs.nestjs.com/) — Framework reference and patterns
- [MongoDB Documentation](https://www.mongodb.com/docs/) — Database reference and optimization
- [Socket.IO Documentation](https://socket.io/docs/) — Real-time communication reference
- [JWT.io](https://jwt.io/) — JSON Web Token introduction and debugger
