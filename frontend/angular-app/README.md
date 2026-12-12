# Angular App

**English** | [繁體中文](./README.zh-TW.md)

Angular 21 frontend for the restaurant ordering system, built with standalone components, signal-based state, and route-driven layouts.

---

## 🚀 Quick Start

```bash
npm install
npm start
# App runs on http://localhost:4200
```

---

## 🏗️ Architecture Highlights

### Angular Patterns
- **Standalone Components** — No NgModules; each component declares its own imports
- **Signal-Based State** — State lives in Angular signals
- **Route-Driven Layouts** — Each group of routes renders inside a layout shell
- **Type Safety** — Strict TypeScript and strict Angular template checks

### Code Organization
- **Feature-Based Structure** — Each feature has its own folder
- **Separation of Concerns** — Components render the UI, services hold state, and presenters format data
- **Shared Utilities** — Pure functions and reusable logic
- **Core Components** — Reusable UI building blocks

---

## 🛣️ Routing & Layout System

Routes are nested inside layout shells:

### Route Structure
```text
/                    → NormalLayoutComponent → HomeComponent
/order               → OrderLayoutComponent → OrderComponent
/order/checkout      → OrderLayoutComponent → CheckoutComponent (lazy-loaded)
/login               → NormalLayoutComponent → LoginComponent
/dashboard           → AdminLayoutComponent → DashboardShell → redirects to /dashboard/tables
/dashboard/*         → AdminLayoutComponent → DashboardShell → Lazy-loaded features
```

### Layout Shells
- **NormalLayout** — The home and login pages
- **OrderLayout** — The guest ordering flow, with its own header and cart
- **AdminLayout** — The staff dashboard, with sidebar navigation

---

## 📁 Project Structure

```text
frontend/
├── docs/                                 # Frontend documentation
│   ├── README.md                         # Documentation index
│   ├── DEPENDENCIES.md                   # npm dependencies
│   └── SETUP.md                          # Development setup
└── angular-app/                          # Angular application
    ├── docs/
    │   ├── README.md                     # Documentation index
    │   └── I18N.md                       # Internationalization guide
    ├── public/                           # Static assets
    │   └── assets/
    │       └── i18n/                     # Translation files (en.json, zh.json)
    ├── src/
    │   ├── app/
    │   │   ├── core/                     # Core infrastructure
    │   │   │   ├── admin-layout/         # Admin dashboard layout
    │   │   │   ├── normal-layout/        # Standard page layout
    │   │   │   ├── order-layout/         # Customer ordering layout
    │   │   │   ├── components/           # Modals, theme and language toggles
    │   │   │   ├── composables/          # useTheme
    │   │   │   ├── config/               # API base URL
    │   │   │   ├── guards/               # Route guards
    │   │   │   └── services/             # API, auth, Socket.IO, theme, language
    │   │   ├── features/                 # Feature modules
    │   │   │   ├── dashboard/            # Dashboard shell and navigation
    │   │   │   ├── home/                 # Landing page
    │   │   │   ├── login/                # Login page
    │   │   │   ├── order/                # Customer ordering
    │   │   │   ├── table-management/     # Table management
    │   │   │   ├── order-management/     # Order management
    │   │   │   ├── menu-management/      # Menu management
    │   │   │   ├── category-management/  # Category management
    │   │   │   ├── store-info/           # Store information
    │   │   │   ├── message-board/        # Staff message board
    │   │   │   ├── business-reports/     # Sales reports
    │   │   │   └── user-management/      # User management
    │   │   ├── shared/                   # Shared components, types, and utilities
    │   │   ├── app.config.ts             # App configuration
    │   │   ├── app.routes.ts             # Route definitions
    │   │   └── app.ts                    # Root component
    │   ├── environments/                 # Environment settings
    │   ├── index.html                    # HTML entry point
    │   ├── main.ts                       # App entry point
    │   └── styles.css                    # Global styles & design tokens
    ├── angular.json                      # Angular CLI config
    ├── package.json                      # Dependencies
    └── README.md                         # This file
```

### Feature Layout
Most features share this layout:

```text
feature-name/
├── feature-name.component.ts             # UI component logic
├── feature-name.component.html           # Component template
├── feature-name.component.scss           # Component styles
├── feature-name.service.ts               # State management
├── feature-name.presenter.ts             # Data formatting
└── feature-name.types.ts                 # Type definitions
```

---

## 🎨 Design System & Theming

### Semantic Color System
Semantic color tokens, defined as CSS variables in `src/styles.css`:

- **Surface Tokens** — Background colors for different elevation levels
- **Text Tokens** — Text colors for each level of emphasis
- **Interactive Tokens** — Brand colors, accents, and interactive states
- **Status Tokens** — Semantic colors for success, warning, error, and info

### Theme Implementation
- **Light/Dark Themes** — Every semantic token has a light and a dark value
- **Theme Switching** — Uses the View Transitions API when the browser supports it
- **Saved Preference** — The chosen theme is saved in localStorage; first-time visitors get the theme that matches their system setting
- **CSS Variables** — Theme values are CSS custom properties

### Styling Architecture
- **Tailwind CSS v4** — Utility-first styling with custom design tokens
- **Component Styles** — Component-scoped SCSS
- **Global Styles** — Design tokens and base styles in `styles.css`
- **Responsive Design** — Mobile-first responsive breakpoints

---

## 🌍 Internationalization (i18n)

### Translation System
- **@ngx-translate/core** — Translations stored as JSON
- **Structural Keys** — Keys describe where text is used, not what it says
- **Saved Language** — The chosen language is saved in localStorage
- **Fallback Language** — Missing translations fall back to Chinese

### Translation Resources
```text
public/assets/i18n/
├── en.json           # English translations
└── zh.json           # Chinese translations
```

### Key Organization
Translation keys are grouped by layer:
- `layout.*` — Shared layout structure
- `common.*` — Shared actions and messages
- `features.*` — Text for each feature
- `language.*` — Language toggle labels

### Implementation Examples
```typescript
// Template usage
{{ 'layout.header.title' | translate }}

// Programmatic usage
this.translate.instant('features.order.addToCart')
```

---

## 🔧 Development Workflow

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

---

## 📊 State Management

### Signal-Based Architecture
- **Component State** — Component-local state lives in signals
- **Service State** — Shared state managed in services
- **Derived State** — Values derived with `computed()`
- **Effects** — Side effects run in `effect()`

### Data Flow Patterns
1. **Component → Service** — User actions trigger service methods
2. **Service → API** — Services handle backend communication
3. **Service → Component** — Signals update component state
4. **Component → View** — Template reacts to signal changes

---

## 🔌 API Integration

### HTTP Communication
- **HttpClient** — All REST calls go through Angular's `HttpClient`
- **Typed Responses** — API responses are typed
- **Error Handling** — `ApiService` unwraps responses, applies a timeout, and normalizes errors in one place
- **Auth Interceptor** — Attaches the access token, and on a 401 refreshes it and retries once

### Real-time Updates
- **WebSocket Integration** — Real-time order and status updates
- **Event Handling** — `EventsWsService` turns Socket.IO events into RxJS streams that feature services subscribe to
- **Connection Management** — Tracks the connection in a signal; Socket.IO reconnects automatically

---

## 🎯 Performance

### Bundle Size
- **Lazy Loading** — Checkout and every dashboard page load on demand through the router
- **Production Builds** — Angular CLI production builds with tree shaking and minification

### Runtime Performance
- **Fine-Grained Updates** — Signals update only what changed
- **OnPush Strategy** — Components use OnPush change detection
- **Image Loading** — Lazy-loaded images

---

## 📚 Related Documentation

### Frontend Documentation
- [**Frontend Setup**](../docs/SETUP.md) — Local development, commands, and troubleshooting
- [**Frontend Dependencies**](../docs/DEPENDENCIES.md) — What each npm package is for
- [**i18n Setup Guide**](./docs/I18N.md) — How ngx-translate is set up

### System Documentation (repository root)
- [**System Documentation**](../../docs/README.md) — Documentation shared by the frontend and backend
- [**Color System**](../../docs/color-system.md) — Design tokens and theming
- [**i18n Naming Conventions**](../../docs/architecture/i18n-naming.md) — How translation keys are named
- [**Feature Guide**](../../docs/page-function-description/page-function-description.md) — What each page does

### Backend Documentation
- [**Node API**](../../backend/node-api/README.md) — NestJS service overview
- [**API Reference**](../../backend/docs/API.md) — Every endpoint and its rules
- [**WebSocket Events**](../../backend/docs/WEBSOCKET.md) — Real-time events
