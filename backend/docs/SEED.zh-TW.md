# 資料庫初始資料

[English](./SEED.md) | **繁體中文**

寫入初始資料的邏輯在 `src/seed/seed.service.ts`，有兩種執行方式：

1. 應用程式啟動時自動執行（`OnModuleInit`）
2. 透過 `npm run seed` 手動執行

---

## 執行順序

`SeedService.seed()` 依序執行以下步驟：

1. `seedTables()`
2. `seedSuperAdmin()`
3. `seedStoreName()`

---

## 各步驟說明

### 桌位
- 新增 10 張桌位（`tableNumber` 1–10，狀態 `available`）
- 僅在 `tables` 集合為空時執行

### Superadmin
- 使用以下環境變數：
    - `SUPERADMIN_USERNAME`（預設 `Charmy`）
    - `SUPERADMIN_PASSWORD`（預設 `Charmying`）
    - `RESET_SUPERADMIN`（預設 `false`）
- 行為：
    - 沒有 superadmin → 建立一個
    - superadmin 已存在且 `RESET_SUPERADMIN=true` → 重設帳密
    - superadmin 已存在且 `RESET_SUPERADMIN=false` → 略過

### 店名
- 確保有一筆預設資料：
    - `label: { zh: '店名', en: 'Store Name' }`
    - `value: { zh: '餐廳點餐系統', en: 'Restaurant Ordering System' }`
    - `order: 0`
    - `isStoreName: true`
    - `isDeletable: false`
- 已有 `isStoreName: true` 的資料時略過

---

## 手動執行

```bash
npm run seed
```

執行流程：

1. 建立 application context
2. 呼叫 `seedService.seed()`
3. 關閉 context 並結束

---

## 安全注意事項

1. 寫入桌位與店名是冪等的，重複執行不會產生重複資料
2. 重設 superadmin 必須明確設定環境變數
3. 生產環境請勿使用預設的弱帳密，務必在安全的環境中設定自己的帳號與密碼
