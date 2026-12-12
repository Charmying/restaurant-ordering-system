# Node API

**English** | [繁體中文](./README.zh-TW.md)

NestJS backend for the restaurant ordering system: a REST API, real-time Socket.IO events, and JWT authentication with role-based access control.

---

## 🚀 Quick Start

```bash
npm install
cp .env.example .env
# Configure .env with your MongoDB URI and JWT secrets
npm run start
# API runs on http://localhost:4000, Swagger UI on http://localhost:4000/api/docs
```

On startup, the app seeds the tables, a superadmin account, and the store name. See [SEED.md](../docs/SEED.md).

---

## 🏗️ Architecture Overview

- **Domain Modules** — Auth, users, tables, orders, menu, categories, store info, messages, and service calls each have their own module, and the `events` module holds the Socket.IO gateway
- **Thin Controllers** — Controllers handle HTTP, services handle business logic
- **Global Guards** — `JwtAuthGuard` and `RolesGuard` run on every route; `@Public()` and `@Roles()` mark the exceptions
- **Validated Input** — A global `ValidationPipe` validates every DTO and rejects fields the DTO doesn't declare
- **Consistent Responses** — `TransformInterceptor` wraps results as `{ success: true, data }`, and `AllExceptionsFilter` formats errors

---

## 🛠️ Technology Stack

| Area | Technology |
|---|---|
| Framework | NestJS 11 (Express) |
| Database | MongoDB with Mongoose |
| Real-time | Socket.IO (`@nestjs/websockets`) |
| Authentication | Passport with `passport-jwt`, bcryptjs |
| Validation | class-validator, class-transformer |
| Security headers | Helmet |
| API docs | `@nestjs/swagger` |
| QR codes | `qrcode`, `uuid` |

---

## 📁 Project Structure

```text
backend/
├── docs/                                 # Backend documentation
│   ├── README.md                         # Documentation index
│   ├── API.md                            # REST API reference
│   ├── ARCHITECTURE.md                   # Architecture patterns
│   ├── AUTH.md                           # Authentication & authorization
│   ├── DATABASE.md                       # Database design
│   ├── DEPENDENCIES.md                   # Package dependencies
│   ├── OPERATIONS.md                     # Deployment & operations
│   ├── SETUP.md                          # Development setup
│   ├── SEED.md                           # Database seeding
│   └── WEBSOCKET.md                      # Real-time events
└── node-api/                             # NestJS application
    ├── src/
    │   ├── common/                       # Cross-cutting concerns
    │   │   ├── constants/                # Role hierarchy and shared constants
    │   │   ├── controllers/              # Health check
    │   │   ├── decorators/               # @CurrentUser, @Public, @Roles
    │   │   ├── filters/                  # Global exception filter
    │   │   ├── guards/                   # JWT and role guards
    │   │   ├── interceptors/             # Response envelope
    │   │   ├── interfaces/               # JWT payload
    │   │   ├── policies/                 # Role policy
    │   │   └── types/                    # Localized string types
    │   ├── config/                       # Environment validation
    │   ├── modules/                      # Domain modules
    │   │   ├── auth/                     # Login, token refresh, logout
    │   │   ├── categories/               # Category order
    │   │   ├── events/                   # Socket.IO gateway
    │   │   ├── menu/                     # Menu items
    │   │   ├── messages/                 # Staff message board
    │   │   ├── orders/                   # Orders and sales reports
    │   │   ├── service-calls/            # Service calls from tables
    │   │   ├── store-info/               # Store details
    │   │   ├── tables/                   # Tables, QR tokens, and checkout
    │   │   └── users/                    # Staff accounts
    │   ├── seed/                         # Database seeding
    │   ├── app.module.ts                 # Root module
    │   └── main.ts                       # Application entry point
    ├── test/                             # End-to-end test setup
    ├── .env.example                      # Environment template
    ├── nest-cli.json                     # NestJS CLI config
    ├── tsconfig.json                     # TypeScript config
    ├── package.json                      # Dependencies
    └── README.md                         # This file
```

### Module Pattern
Most domain modules share this layout:

```text
module-name/
├── dto/                                  # Request DTOs
├── enums/                                # Status and role enums
├── schemas/                              # Mongoose schemas
├── module-name.controller.ts             # HTTP routes
├── module-name.module.ts                 # Module definition
└── module-name.service.ts                # Business logic
```

---

## 🔌 API

All routes are prefixed with `/api`, and Swagger UI is served at `/api/docs`.

| Area | Path | Covers |
|---|---|---|
| Auth | `/api/auth` | Login, token refresh, logout, token verification |
| Users | `/api/users` | Staff accounts and password changes |
| Tables | `/api/tables` | Opening a table with a new QR token, checkout, force reset |
| Orders | `/api/orders` | Placing, serving, completing, and cancelling orders; sales reports |
| Menu | `/api/menu` | Public menu and menu item management |
| Categories | `/api/categories` | Category order |
| Store info | `/api/store-info` | Store details shown to guests |
| Messages | `/api/messages` | Staff message board and pinning |
| Service calls | `/api/service-calls` | Guests calling staff to the table |
| Health | `/api/health` | Health check |

For every route with its access level and rules, see [API.md](../docs/API.md).

---

## 🔐 Authentication & Security

### JWT Authentication
- **Access and Refresh Tokens** — Both are JWTs, valid for 24 hours and 30 days by default (`JWT_ACCESS_EXPIRES_IN`, `JWT_REFRESH_EXPIRES_IN`)
- **Token Rotation** — Every refresh issues a new pair and replaces the refresh token stored in the database
- **Logout** — Clears the stored refresh token, so the old one can't be reused
- **Roles** — Employee, Manager, and Superadmin form a hierarchy; `@Roles()` sets the minimum role a route needs

### Security Measures
- **Password Hashing** — bcryptjs with 12 salt rounds
- **Input Validation** — The global `ValidationPipe` rejects requests with fields a DTO doesn't declare
- **CORS** — HTTP routes allow only `FRONTEND_URL` and `http://localhost:4200`; the Socket.IO gateway accepts any origin
- **Security Headers** — Helmet
- **Not Yet Implemented** — Rate limiting and authentication on the Socket.IO channel

For detailed authentication flows, see [AUTH.md](../docs/AUTH.md).

---

## 🔄 Real-Time Communication

The `/events` Socket.IO namespace broadcasts every event to all connected clients. It has no rooms and no authentication yet.

```typescript
import { io } from 'socket.io-client';

const socket = io('http://localhost:4000/events');
socket.on('order:created', (order) => { /* handle */ });
socket.on('table:activated', ({ tableNumber }) => { /* handle */ });
```

| Area | Events |
|---|---|
| Orders | `order:created`, `order:served`, `order:completed`, `order:cancelled` |
| Tables | `table:activated`, `table:checkoutStarted`, `table:checkoutCompleted`, `table:forceReset` |
| Menu | `menu.created`, `menu.updated`, `menu.deleted` |
| Users | `user.created`, `user.deleted` |
| Messages | `newMessage`, `messageUpdated`, `messagePinned`, `messageDeleted`, `allMessagesDeleted` |
| Service calls | `serviceCall`, `serviceCallHandled` |

For event payloads, see [WEBSOCKET.md](../docs/WEBSOCKET.md).

---

## 🗄️ Database Design

| Collection | Main fields |
|---|---|
| `users` | `username`, `password` (bcrypt hash), `role`, `refreshToken` |
| `tables` | `tableNumber`, `status`, `qrCodeToken`, `qrCodeUrl`, `qrCodeImage`, `totalAmount`, `orderItems` |
| `orders` | `tableNumber`, `items`, `total`, `status`, `token`, `completedAt` |
| `menuitems` | `name`, `description`, `price`, `category`, `categoryOrder`, `image`, `available`, `customFields` |
| `categoryorders` | `categories` |
| `storeinfos` | `label`, `value`, `order`, `isStoreName`, `isDeletable` |
| `messages` | `userId`, `username`, `content`, `isPinned` |
| `servicecalls` | `tableNumber`, `status`, `handledAt` |

Menu item names, descriptions, and store info are stored in both Chinese and English (`{ zh, en }`).

For the full database design, see [DATABASE.md](../docs/DATABASE.md).

---

## 🔧 Development Workflow

```bash
# Install dependencies
npm install

# Start the server
npm run start

# Start in watch mode
npm run start:dev

# Seed the database manually
npm run seed

# Build for production
npm run build

# Run tests
npm test

# Run e2e tests
npm run test:e2e

# Lint code
npm run lint
```

---

## 📚 Related Documentation

### Backend Documentation
- [**API Reference**](../docs/API.md) — Every endpoint and its rules
- [**Authentication and Authorization**](../docs/AUTH.md) — Login, tokens, and roles
- [**Database Design**](../docs/DATABASE.md) — Collections, schemas, and indexes
- [**WebSocket Events**](../docs/WEBSOCKET.md) — Real-time event specifications
- [**Backend Setup**](../docs/SETUP.md) — Local development environment
- [**Database Seeding**](../docs/SEED.md) — Initial data and manual seeding
- [**Backend Dependencies**](../docs/DEPENDENCIES.md) — Why each package is used
- [**Operations Runbook**](../docs/OPERATIONS.md) — Deployment and maintenance
- [**System Architecture**](../docs/ARCHITECTURE.md) — Module boundaries and design patterns

### System Documentation (repository root)
- [**System Documentation**](../../docs/README.md) — Documentation shared by the frontend and backend
- [**Color System**](../../docs/color-system.md) — Design tokens and theming
- [**i18n Naming Conventions**](../../docs/architecture/i18n-naming.md) — How translation keys are named
- [**Feature Guide**](../../docs/page-function-description/page-function-description.md) — What each page does

### Frontend Documentation
- [**Frontend Overview**](../../frontend/README.md) — Index of frontend apps
- [**Frontend Setup**](../../frontend/docs/SETUP.md) — Frontend development setup
