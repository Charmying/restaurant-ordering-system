# API Reference

**English** | [繁體中文](./API.zh-TW.md)

All routes start with `/api`. Swagger generates the complete, always-current endpoint reference at runtime:

- Swagger UI: `/api/docs`
- OpenAPI JSON: `/api/docs-json`

This page covers the behavior rules and integration details that are easy to miss in a raw endpoint list.

---

## Response Envelope (Global)

All successful responses are wrapped by `TransformInterceptor`:

```json
{
  "success": true,
  "data": {}
}
```

All errors are normalized by `AllExceptionsFilter`:

```json
{
  "success": false,
  "error": {
    "code": "BAD_REQUEST",
    "message": "Validation failed",
    "details": []
  }
}
```

---

## Access Legend

| Label | Meaning |
|---|---|
| Public | No JWT required |
| Auth | Valid access token required |
| Employee+ | `employee`, `manager`, `superadmin` |
| Manager+ | `manager`, `superadmin` |
| Superadmin | `superadmin` only |

---

## Endpoints

### Health
| Method | Path | Access | Notes |
|---|---|---|---|
| GET | `/api/health` | Public | Returns the status, server time, and uptime |

### Auth
| Method | Path | Access | Notes |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Logs in with a username and password |
| POST | `/api/auth/refresh` | Public | Rotates both tokens and returns the new pair |
| POST | `/api/auth/logout` | Auth | Clears the stored refresh token |
| GET | `/api/auth/verify` | Auth | Returns the current JWT payload |

### Users
| Method | Path | Access | Notes |
|---|---|---|---|
| GET | `/api/users` | Auth | Superadmin sees everyone, manager sees employees, employee gets 403 |
| POST | `/api/users` | Manager+ | Managers can't create users at or above their own role |
| PUT | `/api/users/:id/password` | Auth | Your own, or anyone's for Manager+; the target's current password is always required |
| DELETE | `/api/users/:id` | Manager+ | Can't delete users at or above your own role |

### Menu
| Method | Path | Access | Notes |
|---|---|---|---|
| GET | `/api/menu` | Public | Only `available: true`, sorted by `categoryOrder`, then `createdAt desc` |
| GET | `/api/menu/:id` | Public | Returns 404 if not found |
| GET | `/api/menu/admin/all` | Manager+ | Includes items that aren't available |
| POST | `/api/menu` | Manager+ | Creates a menu item |
| PUT | `/api/menu/:id` | Manager+ | Partial update |
| DELETE | `/api/menu/:id` | Manager+ | Deletes a menu item |
| POST | `/api/menu/admin/migrate-to-localized` | Superadmin | One-time migration of menu item text to the bilingual format |

### Orders
| Method | Path | Access | Notes |
|---|---|---|---|
| POST | `/api/orders` | Public | Table must be occupied, and the QR token must match |
| GET | `/api/orders/pending` | Auth | Oldest first |
| GET | `/api/orders/served` | Auth | Oldest first |
| GET | `/api/orders/reports` | Manager+ | Completed orders and summary totals |
| GET | `/api/orders` | Auth | All orders, newest first |
| PUT | `/api/orders/:id/serve` | Auth | Allowed only from `pending` |
| PUT | `/api/orders/:id/complete` | Auth | Allowed only from `served`; sets `completedAt` |
| PUT | `/api/orders/:id/cancel` | Auth | Blocked when already `completed` |
| POST | `/api/orders/reset` | Superadmin | Deletes all orders |

### Tables
| Method | Path | Access | Notes |
|---|---|---|---|
| GET | `/api/tables` | Auth | Sorted by table number |
| POST | `/api/tables/:tableNumber/activate` | Auth | Table must be `available`; generates a UUID token and a QR code data URL |
| POST | `/api/tables/:tableNumber/checkout` | Auth | Table must be `occupied`; totals the served orders |
| GET | `/api/tables/:tableNumber/orders` | Public | Active orders for the current session (`pending`, `served`) |
| POST | `/api/tables/:tableNumber/complete-checkout` | Auth | Table must be in `checkout`; marks served orders as completed and resets the table |
| POST | `/api/tables/:tableNumber/force-reset` | Auth | Resets the table regardless of status |

### Categories
| Method | Path | Access | Notes |
|---|---|---|---|
| GET | `/api/categories/order` | Public | Returns the merged category order (saved order plus categories found in the menu) |
| PUT | `/api/categories/order` | Manager+ | Saves the category order and syncs `menu.categoryOrder` |

### Messages
| Method | Path | Access | Notes |
|---|---|---|---|
| GET | `/api/messages` | Auth | Pinned first, then newest first |
| POST | `/api/messages` | Auth | Creates a message as the current user |
| PUT | `/api/messages/:id` | Auth | Only the author can edit |
| PUT | `/api/messages/:id/pin` | Manager+ | Pins a message |
| PUT | `/api/messages/:id/unpin` | Manager+ | Unpins a message |
| DELETE | `/api/messages/:id` | Auth | Manager+ can delete any message; others can delete only their own |
| DELETE | `/api/messages/all` | Superadmin | Deletes all messages |

### Service Calls
| Method | Path | Access | Notes |
|---|---|---|---|
| POST | `/api/service-calls` | Public | Upserts the table's pending call (one per table) |
| GET | `/api/service-calls/pending` | Employee+ | Oldest first |
| PUT | `/api/service-calls/:id/handle` | Employee+ | Sets `handledAt` |

### Store Info
| Method | Path | Access | Notes |
|---|---|---|---|
| GET | `/api/store-info` | Public | Sorted by `order` |
| POST | `/api/store-info` | Manager+ | Creates an entry |
| PUT | `/api/store-info/:id` | Manager+ | Updates `label` and `value` only |
| DELETE | `/api/store-info/:id` | Superadmin | Non-deletable entries return 403 |

---

## Input Validation

- DTO validation uses class-validator with the global `ValidationPipe`.
- Unknown fields are rejected (`forbidNonWhitelisted: true`).
- Query parameters are converted to their declared types (`enableImplicitConversion: true`).

---

## Integration Recommendations

1. Generate a typed client from the OpenAPI spec.
2. Treat the envelope (`success`, `data`, `error`) as a stable contract.
3. Handle 401/403/409/422 explicitly in frontend or API gateway code.
4. For long sessions, support refresh token rotation.
