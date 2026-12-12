# Node API

[English](./README.md) | **繁體中文**

餐廳點餐系統的 NestJS 後端，提供 REST API、Socket.IO 即時事件，以及搭配角色權限控管的 JWT 身分驗證。

---

## 🚀 快速開始

```bash
npm install
cp .env.example .env
# 在 .env 中設定 MongoDB URI 與 JWT secret
npm run start
# API 執行於 http://localhost:4000，Swagger UI 位於 http://localhost:4000/api/docs
```

啟動時會自動建立桌位、超級管理者帳號與店名，詳見 [SEED.zh-TW.md](../docs/SEED.zh-TW.md)。

---

## 🏗️ 架構概覽

- **領域模組** — 認證、帳號、桌位、訂單、菜單、分類、店家資訊、留言與服務鈴各有自己的模組，`events` 模組則負責 Socket.IO gateway
- **精簡控制器** — 控制器處理 HTTP，服務處理業務邏輯
- **全域守衛** — 每個路由都會經過 `JwtAuthGuard` 與 `RolesGuard`，以 `@Public()` 與 `@Roles()` 標註例外
- **輸入驗證** — 全域 `ValidationPipe` 驗證每個 DTO，並拒絕 DTO 沒有宣告的欄位
- **一致的回應** — `TransformInterceptor` 把結果包成 `{ success: true, data }`，`AllExceptionsFilter` 統一錯誤格式

---

## 🛠️ 技術堆疊

| 範圍 | 技術 |
|---|---|
| 框架 | NestJS 11（Express） |
| 資料庫 | MongoDB 與 Mongoose |
| 即時通訊 | Socket.IO（`@nestjs/websockets`） |
| 身分驗證 | Passport 與 `passport-jwt`、bcryptjs |
| 輸入驗證 | class-validator、class-transformer |
| 安全標頭 | Helmet |
| API 文件 | `@nestjs/swagger` |
| QR Code | `qrcode`、`uuid` |

---

## 📁 專案結構

```text
backend/
├── docs/                                 # 後端文件
│   ├── README.zh-TW.md                   # 文件索引
│   ├── API.zh-TW.md                      # REST API 參考
│   ├── ARCHITECTURE.zh-TW.md             # 架構模式
│   ├── AUTH.zh-TW.md                     # 認證與授權
│   ├── DATABASE.zh-TW.md                 # 資料庫設計
│   ├── DEPENDENCIES.zh-TW.md             # 依賴套件
│   ├── OPERATIONS.zh-TW.md               # 部署與維運
│   ├── SETUP.zh-TW.md                    # 開發環境設定
│   ├── SEED.zh-TW.md                     # 資料庫初始資料
│   └── WEBSOCKET.zh-TW.md                # 即時事件
└── node-api/                             # NestJS 應用程式
    ├── src/
    │   ├── common/                       # 跨領域共用程式
    │   │   ├── constants/                # 角色階層與共用常數
    │   │   ├── controllers/              # 健康檢查
    │   │   ├── decorators/               # @CurrentUser、@Public、@Roles
    │   │   ├── filters/                  # 全域例外過濾器
    │   │   ├── guards/                   # JWT 與角色守衛
    │   │   ├── interceptors/             # 回應封裝
    │   │   ├── interfaces/               # JWT payload
    │   │   ├── policies/                 # 角色權限判斷
    │   │   └── types/                    # 中英文字串型別
    │   ├── config/                       # 環境變數驗證
    │   ├── modules/                      # 領域模組
    │   │   ├── auth/                     # 登入、更新 token、登出
    │   │   ├── categories/               # 分類排序
    │   │   ├── events/                   # Socket.IO gateway
    │   │   ├── menu/                     # 菜單品項
    │   │   ├── messages/                 # 員工留言板
    │   │   ├── orders/                   # 訂單與營業報表
    │   │   ├── service-calls/            # 桌邊服務鈴
    │   │   ├── store-info/               # 店家資訊
    │   │   ├── tables/                   # 桌位、QR token 與結帳
    │   │   └── users/                    # 員工帳號
    │   ├── seed/                         # 資料庫初始資料
    │   ├── app.module.ts                 # 根模組
    │   └── main.ts                       # 應用程式入口點
    ├── test/                             # 端對端測試設定
    ├── .env.example                      # 環境變數範本
    ├── nest-cli.json                     # NestJS CLI 設定
    ├── tsconfig.json                     # TypeScript 設定
    ├── package.json                      # 依賴套件
    └── README.zh-TW.md                   # 本文件
```

### 模組結構
大多數領域模組採用相同的結構：

```text
module-name/
├── dto/                                  # 請求 DTO
├── enums/                                # 狀態與角色列舉
├── schemas/                              # Mongoose schema
├── module-name.controller.ts             # HTTP 路由
├── module-name.module.ts                 # 模組定義
└── module-name.service.ts                # 業務邏輯
```

---

## 🔌 API

所有路由都以 `/api` 開頭，Swagger UI 位於 `/api/docs`。

| 範圍 | 路徑 | 內容 |
|---|---|---|
| 認證 | `/api/auth` | 登入、更新 token、登出、驗證 token |
| 帳號 | `/api/users` | 員工帳號與密碼變更 |
| 桌位 | `/api/tables` | 開桌並產生新的 QR token、結帳、強制重設 |
| 訂單 | `/api/orders` | 下單、出菜、完成與取消訂單，以及營業報表 |
| 菜單 | `/api/menu` | 公開菜單與菜單品項管理 |
| 分類 | `/api/categories` | 分類排序 |
| 店家資訊 | `/api/store-info` | 顯示給顧客的店家資訊 |
| 留言 | `/api/messages` | 員工留言板與置頂 |
| 服務鈴 | `/api/service-calls` | 顧客呼叫店員 |
| 健康檢查 | `/api/health` | 服務狀態 |

每個路由的權限與規則請參閱 [API.zh-TW.md](../docs/API.zh-TW.md)。

---

## 🔐 認證與安全

### JWT 身分驗證
- **Access token 與 refresh token** — 兩者都是 JWT，預設有效期限分別為 24 小時與 30 天（`JWT_ACCESS_EXPIRES_IN`、`JWT_REFRESH_EXPIRES_IN`）
- **Token 輪替** — 每次更新都會換發一組新的 token，並取代資料庫裡的 refresh token
- **登出** — 清除資料庫裡的 refresh token，舊的 token 就無法再使用
- **角色** — 員工、管理者與超級管理者構成角色階層，`@Roles()` 設定路由需要的最低角色

### 安全措施
- **密碼雜湊** — bcryptjs，salt rounds 為 12
- **輸入驗證** — 全域 `ValidationPipe` 會拒絕帶有 DTO 未宣告欄位的請求
- **CORS** — HTTP 路由只允許 `FRONTEND_URL` 與 `http://localhost:4200`；Socket.IO 閘道接受任何來源
- **安全標頭** — Helmet
- **尚未實作** — 速率限制，以及 Socket.IO 頻道的身分驗證

詳細認證流程請參閱 [AUTH.zh-TW.md](../docs/AUTH.zh-TW.md)。

---

## 🔄 即時通訊

`/events` 這個 Socket.IO 命名空間會把每個事件廣播給所有連線，目前沒有分房間，也沒有身分驗證。

```typescript
import { io } from 'socket.io-client';

const socket = io('http://localhost:4000/events');
socket.on('order:created', (order) => { /* handle */ });
socket.on('table:activated', ({ tableNumber }) => { /* handle */ });
```

| 範圍 | 事件 |
|---|---|
| 訂單 | `order:created`、`order:served`、`order:completed`、`order:cancelled` |
| 桌位 | `table:activated`、`table:checkoutStarted`、`table:checkoutCompleted`、`table:forceReset` |
| 菜單 | `menu.created`、`menu.updated`、`menu.deleted` |
| 帳號 | `user.created`、`user.deleted` |
| 留言 | `newMessage`、`messageUpdated`、`messagePinned`、`messageDeleted`、`allMessagesDeleted` |
| 服務鈴 | `serviceCall`、`serviceCallHandled` |

各事件的 payload 請參閱 [WEBSOCKET.zh-TW.md](../docs/WEBSOCKET.zh-TW.md)。

---

## 🗄️ 資料庫設計

| 集合 | 主要欄位 |
|---|---|
| `users` | `username`、`password`（bcrypt 雜湊）、`role`、`refreshToken` |
| `tables` | `tableNumber`、`status`、`qrCodeToken`、`qrCodeUrl`、`qrCodeImage`、`totalAmount`、`orderItems` |
| `orders` | `tableNumber`、`items`、`total`、`status`、`token`、`completedAt` |
| `menuitems` | `name`、`description`、`price`、`category`、`categoryOrder`、`image`、`available`、`customFields` |
| `categoryorders` | `categories` |
| `storeinfos` | `label`、`value`、`order`、`isStoreName`、`isDeletable` |
| `messages` | `userId`、`username`、`content`、`isPinned` |
| `servicecalls` | `tableNumber`、`status`、`handledAt` |

菜單品項的名稱、描述與店家資訊都以中英文（`{ zh, en }`）儲存。

完整資料庫設計請參閱 [DATABASE.zh-TW.md](../docs/DATABASE.zh-TW.md)。

---

## 🔧 開發流程

```bash
# 安裝依賴套件
npm install

# 啟動伺服器
npm run start

# 以監看模式啟動
npm run start:dev

# 手動寫入初始資料
npm run seed

# 建置生產版本
npm run build

# 執行測試
npm test

# 執行端對端測試
npm run test:e2e

# 程式碼檢查
npm run lint
```

---

## 📚 相關文件

### 後端文件
- [**API 參考**](../docs/API.zh-TW.md) — 所有端點與規則
- [**認證與授權**](../docs/AUTH.zh-TW.md) — 登入、token 與角色權限
- [**資料庫設計**](../docs/DATABASE.zh-TW.md) — 集合、schema 與索引
- [**WebSocket 事件**](../docs/WEBSOCKET.zh-TW.md) — 即時事件規格
- [**後端設定**](../docs/SETUP.zh-TW.md) — 本機開發環境
- [**資料庫初始資料**](../docs/SEED.zh-TW.md) — 初始資料與手動寫入
- [**後端依賴套件**](../docs/DEPENDENCIES.zh-TW.md) — 各套件的用途
- [**維運手冊**](../docs/OPERATIONS.zh-TW.md) — 部署與維護
- [**系統架構**](../docs/ARCHITECTURE.zh-TW.md) — 模組界線與設計模式

### 系統文件（repo 根目錄）
- [**系統文件**](../../docs/README.zh-TW.md) — 跨前後端的系統文件
- [**色彩系統**](../../docs/color-system.zh-TW.md) — 設計 token 與主題
- [**i18n 命名慣例**](../../docs/architecture/i18n-naming.zh-TW.md) — 翻譯鍵的命名方式
- [**功能導覽**](../../docs/page-function-description/page-function-description.zh-TW.md) — 各頁面功能簡介

### 前端文件
- [**前端總覽**](../../frontend/README.zh-TW.md) — 前端應用索引
- [**前端設定**](../../frontend/docs/SETUP.zh-TW.md) — 前端開發設定
