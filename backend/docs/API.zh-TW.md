# API 參考

[English](./API.md) | **繁體中文**

所有路由都以 `/api` 開頭。完整且隨時最新的端點規格由 Swagger 在執行時產生：

- Swagger UI：`/api/docs`
- OpenAPI JSON：`/api/docs-json`

本文件記錄單看端點清單時容易忽略的行為規則與整合注意事項。

---

## 回應封裝（全域）

所有成功回應都由 `TransformInterceptor` 包裝：

```json
{
  "success": true,
  "data": {}
}
```

所有錯誤都由 `AllExceptionsFilter` 統一格式：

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

## 存取權限說明

| 標籤 | 意義 |
|---|---|
| Public | 不需要 JWT |
| Auth | 需要有效的 access token |
| Employee+ | `employee`、`manager`、`superadmin` |
| Manager+ | `manager`、`superadmin` |
| Superadmin | 僅 `superadmin` |

---

## 端點一覽

### 健康檢查
| 方法 | 路徑 | 存取 | 說明 |
|---|---|---|------|
| GET | `/api/health` | Public | 回傳狀態、伺服器時間與運作時間 |

### 認證
| 方法 | 路徑 | 存取 | 說明 |
|---|---|---|------|
| POST | `/api/auth/login` | Public | 使用者名稱與密碼登入 |
| POST | `/api/auth/refresh` | Public | 輪替並回傳新的 access token 與 refresh token |
| POST | `/api/auth/logout` | Auth | 清除已儲存的 refresh token |
| GET | `/api/auth/verify` | Auth | 回傳目前的 JWT payload |

### 使用者
| 方法 | 路徑 | 存取 | 說明 |
|---|---|---|------|
| GET | `/api/users` | Auth | superadmin 可看到全部，manager 只能看到 employee，employee 會收到 403 |
| POST | `/api/users` | Manager+ | manager 無法建立與自己同級或更高角色的使用者 |
| PUT | `/api/users/:id/password` | Auth | 可改自己的密碼；Manager+ 可改任何人的密碼；一律需要對方目前的密碼 |
| DELETE | `/api/users/:id` | Manager+ | 無法刪除與自己同級或更高角色的使用者 |

### 菜單
| 方法 | 路徑 | 存取 | 說明 |
|---|---|---|------|
| GET | `/api/menu` | Public | 僅 `available: true`，依 `categoryOrder` 排序，再依 `createdAt` 由新到舊 |
| GET | `/api/menu/:id` | Public | 找不到時回傳 404 |
| GET | `/api/menu/admin/all` | Manager+ | 包含未供應的品項 |
| POST | `/api/menu` | Manager+ | 建立菜單品項 |
| PUT | `/api/menu/:id` | Manager+ | 部分更新 |
| DELETE | `/api/menu/:id` | Manager+ | 刪除菜單品項 |
| POST | `/api/menu/admin/migrate-to-localized` | Superadmin | 一次性將菜單品項文字轉為中英雙語格式 |

### 訂單
| 方法 | 路徑 | 存取 | 說明 |
|---|---|---|------|
| POST | `/api/orders` | Public | 桌位須為使用中，且 QR token 相符 |
| GET | `/api/orders/pending` | Auth | 由舊到新 |
| GET | `/api/orders/served` | Auth | 由舊到新 |
| GET | `/api/orders/reports` | Manager+ | 已完成的訂單與彙總統計 |
| GET | `/api/orders` | Auth | 所有訂單，由新到舊 |
| PUT | `/api/orders/:id/serve` | Auth | 只能從 `pending` 變更 |
| PUT | `/api/orders/:id/complete` | Auth | 只能從 `served` 變更；會寫入 `completedAt` |
| PUT | `/api/orders/:id/cancel` | Auth | 已 `completed` 的訂單無法取消 |
| POST | `/api/orders/reset` | Superadmin | 刪除所有訂單 |

### 桌位
| 方法 | 路徑 | 存取 | 說明 |
|---|---|---|------|
| GET | `/api/tables` | Auth | 依桌號排序 |
| POST | `/api/tables/:tableNumber/activate` | Auth | 桌位須為 `available`；產生 UUID token 與 QR Code data URL |
| POST | `/api/tables/:tableNumber/checkout` | Auth | 桌位須為 `occupied`；加總已出菜的訂單 |
| GET | `/api/tables/:tableNumber/orders` | Public | 本次開桌期間進行中的訂單（`pending`、`served`） |
| POST | `/api/tables/:tableNumber/complete-checkout` | Auth | 桌位須為 `checkout`；將已出菜的訂單標記為完成並重設桌位 |
| POST | `/api/tables/:tableNumber/force-reset` | Auth | 不論狀態都重設桌位 |

### 分類
| 方法 | 路徑 | 存取 | 說明 |
|---|---|---|------|
| GET | `/api/categories/order` | Public | 回傳合併後的分類順序（已儲存的順序加上菜單中的分類） |
| PUT | `/api/categories/order` | Manager+ | 更新分類順序並同步 `menu.categoryOrder` |

### 留言
| 方法 | 路徑 | 存取 | 說明 |
|---|---|---|------|
| GET | `/api/messages` | Auth | 置頂在前，其餘由新到舊 |
| POST | `/api/messages` | Auth | 以目前使用者身分建立留言 |
| PUT | `/api/messages/:id` | Auth | 僅作者可編輯 |
| PUT | `/api/messages/:id/pin` | Manager+ | 置頂留言 |
| PUT | `/api/messages/:id/unpin` | Manager+ | 取消置頂留言 |
| DELETE | `/api/messages/:id` | Auth | Manager+ 可刪除任何留言，其他人只能刪除自己的 |
| DELETE | `/api/messages/all` | Superadmin | 刪除所有留言 |

### 服務鈴
| 方法 | 路徑 | 存取 | 說明 |
|---|---|---|------|
| POST | `/api/service-calls` | Public | 每桌只保留一筆待處理呼叫（upsert） |
| GET | `/api/service-calls/pending` | Employee+ | 由舊到新 |
| PUT | `/api/service-calls/:id/handle` | Employee+ | 設定 `handledAt` |

### 店家資訊
| 方法 | 路徑 | 存取 | 說明 |
|---|---|---|------|
| GET | `/api/store-info` | Public | 依 `order` 排序 |
| POST | `/api/store-info` | Manager+ | 建立項目 |
| PUT | `/api/store-info/:id` | Manager+ | 只更新 `label` 與 `value` |
| DELETE | `/api/store-info/:id` | Superadmin | 不可刪除的項目回傳 403 |

---

## 輸入驗證

- DTO 驗證使用 class-validator 搭配全域 `ValidationPipe`
- 拒絕未宣告的欄位（`forbidNonWhitelisted: true`）
- 查詢參數會自動轉換型別（`enableImplicitConversion: true`）

---

## 整合建議

1. 用 OpenAPI 規格產生有型別的用戶端
2. 將回應封裝（`success`、`data`、`error`）視為穩定的格式
3. 在前端或 API gateway 程式碼中明確處理 401/403/409/422
4. 需要長時間保持登入時，請支援 refresh token 輪替
