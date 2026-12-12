# Database Design

**English** | [繁體中文](./DATABASE.zh-TW.md)

The backend uses MongoDB with Mongoose schemas under `src/modules/**/schemas`.
All schemas enable `timestamps: true`.

---

## Collection Overview

| Collection | Purpose |
|---|---|
| `users` | Staff accounts and auth state |
| `orders` | Customer orders and lifecycle status |
| `menuitems` | Menu items |
| `tables` | Table session and checkout state |
| `messages` | Staff message board |
| `servicecalls` | Guests calling staff to the table |
| `storeinfos` | Store details |
| `categoryorders` | Category order |

---

## Schemas

### User
- `username` unique, trimmed, 2–50 characters
- `password` at least 6 characters, `select: false`
- `role` enum (`employee`, `manager`, `superadmin`), default `employee`
- `refreshToken` optional, `select: false`
- a pre-save hook hashes the password whenever it changes
- `toJSON` strips `password`, `refreshToken`, `__v`
- index: `{ role: 1 }`

### Order
- `tableNumber`, `items[]`, `total`, `token` required
- `status` enum default `pending`
- `completedAt` set when completed
- indexes:
    - `{ status: 1, createdAt: -1 }`
    - `{ tableNumber: 1, status: 1 }`
    - `{ token: 1 }`

Order item subdocument (`_id: false`):

- `menuItemId` (ObjectId ref `MenuItem`)
- `name`, `price`, `quantity`, `subtotal` required
- optional `customization` object

### MenuItem
- required: `name`, `price`
- optional with defaults: `description`, `category[]`, `categoryOrder`, `image`, `customFields[]`, `available`
- indexes:
    - `{ category: 1 }`
    - `{ available: 1 }`
    - `{ categoryOrder: 1 }`

### Table
- `tableNumber` unique
- `status` enum default `available`
- QR/session fields: `qrCodeUrl`, `qrCodeToken`, `qrCodeImage`
- checkout fields: `totalAmount`, `orderItems[]`
- indexes:
    - `{ status: 1 }`
    - `{ tableNumber: 1 }`

### Message
- fields: `userId`, `username`, `content`, `isPinned`
- index: `{ isPinned: -1, createdAt: -1 }`

### ServiceCall
- fields: `tableNumber`, `status` (`pending|handled`), `handledAt`
- indexes:
    - `{ status: 1, createdAt: 1 }`
    - partial unique index `{ tableNumber: 1, status: 1 }` where `status = pending`

### StoreInfo
- fields: `label`, `value`, `order`, `isStoreName`, `isDeletable`
- indexes:
    - `{ order: 1 }`
    - partial unique index `{ isStoreName: 1 }` where `isStoreName = true`

### CategoryOrder
- field: `categories: string[]`
- kept as a single document via `findOneAndUpdate(..., { upsert: true })`

---

## State Lifecycles

### Table Status
```text
available -> occupied -> checkout -> available
    ^                       |
    +----- force-reset -----+
```

### Order Status
```text
pending -> served -> completed
   |         |
   +-> cancelled <-+
```

---

## Design Notes

1. `Order.items` stores snapshots (`name`, `price`) so past orders stay accurate when the menu changes.
2. Each table session gets a new token, so guests from an earlier session can't keep ordering.
3. Partial unique indexes enforce business rules in the database: one store name, and one pending service call per table.
4. Authorization rules stay in the service layer; schemas handle only structure and index-level integrity.
