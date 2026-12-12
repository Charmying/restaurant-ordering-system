# i18n Naming Conventions

**English** | [繁體中文](./i18n-naming.zh-TW.md)

## Principles

1. **Keys describe structure, not UI copy**

    - A key says where text appears and what it's for, not what it says

2. **Do not use visible text as keys**

    - ❌ `home.customerOrdering`
    - ✅ `page.home.entry.customer`

3. **Group keys by layer**

    - `layout.*` — Shared layout structure
    - `common.*` — Shared UI actions, statuses, and messages
    - `features.*` — Text for each feature
    - `language.*` — Language toggle labels

4. **Keys should explain themselves**

    - You should know where a key is used without opening the UI

---

## Structure

```text
layout.{component}.{element}
common.{action|status|message}
features.{domain}.{section}.{element}
language.{section}.{element}
```

---

## Examples

### Layout (Shared across pages)
```text
layout.header.title
```

### Common (Shared actions and statuses)
```text
common.cancel
common.save
common.processing
common.noData
```

### Feature
```text
features.home.hero.title
features.home.hero.subtitle
features.home.entry.customer.title
features.home.entry.customer.description
features.home.entry.admin.title
features.home.entry.admin.description
```

---

## Usage in Templates

```html
<div>
  {{ 'layout.header.title' | translate }}
</div>

<button>
  {{ 'features.home.entry.customer.title' | translate }}
  <small>{{ 'features.home.entry.customer.description' | translate }}</small>
</button>
```

---

## Naming Conflicts

If a key could belong to multiple domains, prefer:

1. `common.*` only for actions, statuses, and messages used everywhere
2. `layout.*` when it's part of a shared layout shell
3. `features.*` for everything else (default)

---

## Current Language Files

- `frontend/angular-app/public/assets/i18n/en.json`
- `frontend/angular-app/public/assets/i18n/zh.json`

---

## Why This Matters

- **Scalability**: Even 10,000 keys stay organized
- **Refactoring**: Change UI text without touching code
- **Collaboration**: Translators can see the context
- **Maintenance**: Every key's purpose is clear

---

## Key Format

Keys are nested JSON objects, and no key name contains a dot. A key such as `features.home.entry.customer.description` is the path to a string; a key that points to an object, such as `features.home.entry.customer`, cannot be translated on its own.
