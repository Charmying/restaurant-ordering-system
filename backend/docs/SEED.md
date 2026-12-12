# Database Seeding

**English** | [繁體中文](./SEED.zh-TW.md)

Seeding lives in `src/seed/seed.service.ts` and runs in two ways:

1. Automatically on app startup (`OnModuleInit`)
2. Manually via `npm run seed`

---

## Seed Order

`SeedService.seed()` runs these steps in order:

1. `seedTables()`
2. `seedSuperAdmin()`
3. `seedStoreName()`

---

## Step Details

### Tables
- Inserts 10 tables (`tableNumber` 1–10, status `available`)
- Runs only when the `tables` collection is empty

### Superadmin
- Uses these environment variables:
    - `SUPERADMIN_USERNAME` (default `Charmy`)
    - `SUPERADMIN_PASSWORD` (default `Charmying`)
    - `RESET_SUPERADMIN` (default `false`)
- Behavior:
    - no superadmin → creates one
    - superadmin exists and `RESET_SUPERADMIN=true` → resets its credentials
    - superadmin exists and `RESET_SUPERADMIN=false` → skips

### Store Name
- Makes sure a default record exists:
    - `label: { zh: '店名', en: 'Store Name' }`
    - `value: { zh: '餐廳點餐系統', en: 'Restaurant Ordering System' }`
    - `order: 0`
    - `isStoreName: true`
    - `isDeletable: false`
- Skips if a record with `isStoreName: true` already exists

---

## Manual Run

```bash
npm run seed
```

What the runner does:

1. creates an application context
2. calls `seedService.seed()`
3. closes the context and exits

---

## Safety Notes

1. Seeding the tables and the store name is idempotent.
2. Resetting the superadmin requires an explicit environment variable.
3. In production, don't use the weak defaults; always set your own username and password in a secure environment.
