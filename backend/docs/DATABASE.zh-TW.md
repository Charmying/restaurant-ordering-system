# 資料庫設計

[English](./DATABASE.md) | **繁體中文**

後端使用 MongoDB 搭配 `src/modules/**/schemas` 下的 Mongoose schema。
所有 schema 都啟用 `timestamps: true`。

---

## 集合概覽

| 集合 | 用途 |
|---|------|
| `users` | 員工帳號與認證狀態 |
| `orders` | 顧客訂單與生命週期狀態 |
| `menuitems` | 菜單品項 |
| `tables` | 桌位的開桌與結帳狀態 |
| `messages` | 員工留言板 |
| `servicecalls` | 顧客呼叫店員（服務鈴） |
| `storeinfos` | 店家資訊 |
| `categoryorders` | 分類排序 |

---

## Schema

### User
- `username` 唯一、去除前後空白、長度 2–50 個字元
- `password` 至少 6 個字元、`select: false`
- `role` 列舉（`employee`、`manager`、`superadmin`）、預設 `employee`
- `refreshToken` 選填、`select: false`
- 密碼變更時，pre-save hook 會重新雜湊
- `toJSON` 移除 `password`、`refreshToken`、`__v`
- 索引：`{ role: 1 }`

### Order
- `tableNumber`、`items[]`、`total`、`token` 必填
- `status` 為列舉，預設 `pending`
- `completedAt` 在訂單完成時寫入
- 索引：
    - `{ status: 1, createdAt: -1 }`
    - `{ tableNumber: 1, status: 1 }`
    - `{ token: 1 }`

訂單品項子文件（`_id: false`）：

- `menuItemId` (ObjectId ref `MenuItem`)
- `name`、`price`、`quantity`、`subtotal` 必填
- 選填的 `customization` 物件

### MenuItem
- 必填：`name`、`price`
- 選填（有預設值）：`description`、`category[]`、`categoryOrder`、`image`、`customFields[]`、`available`
- 索引：
    - `{ category: 1 }`
    - `{ available: 1 }`
    - `{ categoryOrder: 1 }`

### Table
- `tableNumber` 唯一
- `status` 為列舉，預設 `available`
- QR Code 與開桌欄位：`qrCodeUrl`、`qrCodeToken`、`qrCodeImage`
- 結帳欄位：`totalAmount`、`orderItems[]`
- 索引：
    - `{ status: 1 }`
    - `{ tableNumber: 1 }`

### Message
- 欄位：`userId`、`username`、`content`、`isPinned`
- 索引：`{ isPinned: -1, createdAt: -1 }`

### ServiceCall
- 欄位：`tableNumber`、`status`（`pending|handled`）、`handledAt`
- 索引：
    - `{ status: 1, createdAt: 1 }`
    - 部分唯一索引 `{ tableNumber: 1, status: 1 }`，條件為 `status = pending`

### StoreInfo
- 欄位：`label`、`value`、`order`、`isStoreName`、`isDeletable`
- 索引：
    - `{ order: 1 }`
    - 部分唯一索引 `{ isStoreName: 1 }`，條件為 `isStoreName = true`

### CategoryOrder
- 欄位：`categories: string[]`
- 透過 `findOneAndUpdate(..., { upsert: true })` 維持只有一筆文件

---

## 狀態生命週期

### 桌位狀態
```text
available -> occupied -> checkout -> available
    ^                       |
    +----- force-reset -----+
```

### 訂單狀態
```text
pending -> served -> completed
   |         |
   +-> cancelled <-+
```

---

## 設計說明

1. `Order.items` 儲存快照（`name`、`price`），日後菜單變動時仍能保留正確的歷史資料
2. 每次開桌都會產生新的 token，上一組顧客無法繼續點餐
3. 部分唯一索引在資料庫層級確保業務規則：店名只有一筆、每桌只有一筆待處理的服務呼叫
4. 授權限制留在 service 層；schema 只負責結構與索引層級的完整性
