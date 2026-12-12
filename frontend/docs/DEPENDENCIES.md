# Frontend Dependencies

**English** | [繁體中文](./DEPENDENCIES.zh-TW.md)

This document lists the dependencies declared in **`frontend/angular-app/package.json`** and what the Angular app uses them for. If other frontend apps are added, such as a React version, each will have its own manifest; extend this document or add a file next to it in `frontend/docs/`.

---

## Runtime Dependencies

### Angular Core
- **@angular/common** — common directives, pipes, and HTTP helpers
- **@angular/compiler** — template compilation
- **@angular/core** — Angular core runtime
- **@angular/forms** — template and reactive forms
- **@angular/platform-browser** — runs the app in the browser
- **@angular/router** — routing, layout composition, and lazy loading

### Internationalization
- **@ngx-translate/core** — translation service and pipes (JSON-based)

### Real-time
- **socket.io-client** — live updates from the backend's `/events` namespace

### Utilities
- **rxjs** — reactive streams (signals interop and async data)
- **tslib** — TypeScript runtime helpers

---

## Tooling & Build Dependencies

### Build System
- **@angular/build** — application builder (esbuild-based)
- **@angular/cli** — Angular CLI
- **@angular/compiler-cli** — AOT compiler

### Styling
- **tailwindcss** — utility-first CSS (v4)
- **@tailwindcss/postcss** — Tailwind v4 PostCSS integration
- **postcss** — CSS transformation pipeline

### Testing
- **jsdom** — DOM implementation for unit tests
- **vitest** — unit test runner

### Language
- **typescript** — TypeScript compiler

---

## Package Manager

- **npm@10.9.4** — package manager version pinned in `packageManager`
