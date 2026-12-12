# Restaurant Ordering System

**English** | [繁體中文](./README.zh-TW.md)

[Feature Guide](./docs/page-function-description/page-function-description.md) — What each page does

A full-stack restaurant ordering and management system, built as a personal project to practice frontend and backend integration, databases, authentication, and real-time communication. It was deployed to production with MongoDB and is offline for now. The code can go back online once it's pointed at a database and the settings are adjusted. The Feature Guide above walks through every page with screenshots.

---

## 🎯 What is This?

Guests scan the QR code on their table to order from their phones, and new orders show up on the staff dashboard in real time. Staff also manage tables, the menu, store info, messages, sales reports, and accounts from the dashboard.

---

## ⚡ Quick Start

### Prerequisites
- Node.js 20.19+, 22.12+, or 24+
- npm v10+
- MongoDB (local or cloud)

### Get Running in 3 Steps

```bash
# 1. Clone the repository
git clone https://github.com/Charmying/restaurant-ordering-system
cd restaurant-ordering-system

# 2. Start the backend
cd backend/node-api
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secrets
npm run start
# API runs on http://localhost:4000

# 3. Start the frontend (in a new terminal, from the repository root)
cd frontend/angular-app
npm install
npm run start
# App runs on http://localhost:4200
```

---

## 🌟 Core Features

- **📱 QR Code Ordering** — Guests scan the QR code on their table to browse the menu and order
- **🎛️ Admin Dashboard** — Manage tables, orders, menu items, categories, store info, the message board, sales reports, and users
- **🌍 Multi-language** — English and Traditional Chinese; menu items and store info are stored in both languages
- **🎨 Light/Dark Theme** — Theme system built on semantic design tokens
- **⚡ Real-time Updates** — WebSocket-powered live order and status updates
- **🔒 Authentication** — JWT access and refresh tokens with role-based access control

---

## 🛠️ Technology Stack

### Frontend
- Angular 21 (standalone components, signals)
- Tailwind CSS v4
- @ngx-translate/core
- Socket.IO client

### Backend
- NestJS 11
- MongoDB + Mongoose
- JWT + Passport.js
- Socket.IO
- Swagger/OpenAPI

---

## 📚 Documentation

### 🚀 Getting Started
- [Frontend Setup](./frontend/docs/SETUP.md) — Frontend development environment
- [Backend Setup](./backend/docs/SETUP.md) — Backend development environment

### 🏗️ Architecture
- [System Documentation](./docs/README.md) — Documentation shared by the frontend and backend
- [Frontend Overview](./frontend/README.md) — Client applications (`angular-app`, …)
- [Backend Overview](./backend/README.md) — Server applications (`node-api`, …)

### 📖 Development Guides
- [Color System](./docs/color-system.md) — Design tokens and theming
- [i18n Naming Conventions](./docs/architecture/i18n-naming.md) — How translation keys are named
- [Feature Guide](./docs/page-function-description/page-function-description.md) — What each page does
- [API Reference](./backend/docs/API.md) — REST endpoints and rules
- [WebSocket Events](./backend/docs/WEBSOCKET.md) — Real-time event specifications

### 🔐 Security & Operations
- [Authentication and Authorization](./backend/docs/AUTH.md) — Login, tokens, and roles
- [Database Design](./backend/docs/DATABASE.md) — Collections, schemas, and indexes
- [Operations Runbook](./backend/docs/OPERATIONS.md) — Deployment and maintenance

---

## 📁 Project Structure

```text
restaurant-ordering-system/
├── backend/
│   ├── docs/              # Backend engineering docs
│   ├── node-api/          # NestJS service (source, package.json)
│   └── README.md
├── frontend/
│   ├── docs/              # Frontend setup and dependency docs
│   ├── angular-app/       # Angular client (source, package.json)
│   └── README.md
├── docs/                  # System-level documentation
│   ├── architecture/
│   └── README.md
├── LICENSE
└── README.md
```
