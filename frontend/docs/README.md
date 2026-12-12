# Frontend Documentation

**English** | [繁體中文](./README.zh-TW.md)

## Scope

This folder holds the setup and dependency docs shared across **`frontend/`**. `SETUP` and `DEPENDENCIES` currently cover **`angular-app/`**; framework-specific docs stay inside each app.

When you add **`react-app/`**, **`vue-app/`**, or similar, give that folder its own **`README.md`**, plus a **`docs/`** folder if it needs framework-specific notes on building, routing, or testing. Then link it from here and from **[`../README.md`](../README.md)**. Rules for the whole product, such as colors, i18n key naming, and the feature guide, stay in the repository root **`docs/`**.

---

## Index

### Getting Started
- [**Frontend Setup**](./SETUP.md) — Local development, commands, and troubleshooting
- [**Frontend Dependencies**](./DEPENDENCIES.md) — What each npm package is for

### App-Specific (Angular)
- [**Angular App**](../angular-app/README.md) — Overview and quick start
- [**i18n Setup Guide**](../angular-app/docs/I18N.md) — How the Angular app loads translations

---

## Related Documentation (repository root)

- [System Documentation](../../docs/README.md)
- [i18n Naming Conventions](../../docs/architecture/i18n-naming.md)
