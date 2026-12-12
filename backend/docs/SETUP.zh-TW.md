# 後端設定

[English](./SETUP.md) | **繁體中文**

## Monorepo 結構

可執行的 NestJS 服務位於 **`node-api/`**（在 repo 的 `backend/` 底下）。以下所有 `npm` 指令請在該目錄執行：

```bash
cd node-api
```

環境變數在 `node-api/.env`，套件資訊在 `node-api/package.json`。

---

後端是一個 NestJS 服務，提供：

- REST API：`/api/*`
- Swagger UI：`/api/docs`
- Socket.IO 命名空間：`/events`

---

## 前置需求

- Node.js 20.19+（建議 LTS）
- npm 10+
- MongoDB（本機或 Atlas）

建議：

- `mongosh`：資料庫診斷
- Postman 或 Insomnia：測試 API

---

## 快速開始

### 1. 安裝依賴

```bash
cd node-api
npm install
```

### 2. 建立環境變數檔案
macOS/Linux：

```bash
cd node-api
cp .env.example .env
```

Windows PowerShell：

```powershell
cd node-api
Copy-Item .env.example .env
```

### 3. 填寫必要變數
至少需要：

- `MONGO_URI`
- `JWT_ACCESS_SECRET`（至少 32 個字元）
- `JWT_REFRESH_SECRET`（至少 32 個字元）

### 4. 啟動開發伺服器
```bash
cd node-api
npm run start:dev
```

預設 URL：`http://localhost:4000`

Swagger：`http://localhost:4000/api/docs`

---

## 環境變數

變數在啟動時由 Joi 驗證（`node-api/src/config/env.validation.ts`）。
必要的值無效或缺少時，應用程式會在啟動時停止。

| 變數 | 必要 | 預設 | 說明 |
|---|---|---|------|
| `NODE_ENV` | 否 | `development` | `development`、`production`、`test` |
| `PORT` | 否 | `4000` | HTTP 監聽埠號 |
| `MONGO_URI` | 是 | - | MongoDB 連線 URI |
| `FRONTEND_URL` | 否 | `http://localhost:4200` | CORS 允許的來源，可用逗號分隔；`http://localhost:4200` 一律允許 |
| `JWT_ACCESS_SECRET` | 是 | - | Access token secret，至少 32 個字元 |
| `JWT_REFRESH_SECRET` | 是 | - | Refresh token secret，至少 32 個字元 |
| `JWT_ACCESS_EXPIRES_IN` | 否 | `24h` | Access token TTL |
| `JWT_REFRESH_EXPIRES_IN` | 否 | `30d` | Refresh token TTL |
| `SUPERADMIN_USERNAME` | 否 | `Charmy` | 初始 superadmin 的使用者名稱 |
| `SUPERADMIN_PASSWORD` | 否 | `Charmying` | 初始 superadmin 的密碼 |
| `RESET_SUPERADMIN` | 否 | `false` | 設為 `true` 時，啟動時會重設現有 superadmin 的帳密 |

---

## 指令

| 指令 | 用途 |
|---|------|
| `npm run start` | 啟動應用程式 |
| `npm run start:dev` | 以監看模式啟動 |
| `npm run start:debug` | 以監看模式啟動並開啟偵錯器 |
| `npm run build` | 編譯至 `dist` |
| `npm run start:prod` | 執行生產環境建置 |
| `npm run seed` | 只寫入初始資料 |
| `npm run lint` | 執行 ESLint 並自動修正 |
| `npm run format` | 以 Prettier 格式化 |
| `npm test` | 執行單元測試 |
| `npm run test:watch` | 以監看模式執行單元測試 |
| `npm run test:cov` | 執行單元測試並產生覆蓋率報告 |
| `npm run test:e2e` | 執行端對端測試 |

---

## 在生產環境執行

```bash
cd node-api
npm run build
npm run start:prod
```

生產環境檢查清單：

1. `NODE_ENV=production`
2. 設定高強度的 JWT secrets
3. `MONGO_URI` 指向生產環境的叢集
4. `FRONTEND_URL` 設為生產環境前端的 origin

---

## 疑難排解

### 埠號已被使用
在 `.env` 中設定另一個埠號：

```env
PORT=4001
```

### MongoDB 連線失敗
```bash
mongosh "mongodb://localhost:27017/restaurant-ordering"
```

### 環境變數驗證失敗
檢查啟動日誌，並對照 `node-api/src/config/env.validation.ts` 確認變數。

### 全新重新安裝
macOS/Linux：

```bash
cd node-api
rm -rf node_modules package-lock.json dist
npm install
```

Windows PowerShell：

```powershell
cd node-api
Remove-Item -Recurse -Force node_modules, dist
Remove-Item -Force package-lock.json
npm install
```
