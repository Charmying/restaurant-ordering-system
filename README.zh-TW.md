# 餐廳點餐系統

[English](./README.md) | **繁體中文**

[功能導覽](./docs/page-function-description/page-function-description.zh-TW.md) — 各頁面功能簡介

全端的餐廳點餐與管理系統，是用來練習前後端整合、資料庫、身分驗證與即時通訊的個人專案。系統曾部署上線並連接 MongoDB，目前暫時下架；只要接上資料庫、稍微調整設定，就能重新上線。上方的功能導覽附有截圖，逐頁介紹各項功能。

---

## 🎯 這是什麼？

顧客用手機掃描桌上的 QR Code 就能點餐，新訂單會即時出現在管理後台；店員也在後台管理桌位、菜單、店家資訊、留言、營業報表與帳號。

---

## ⚡ 快速開始

### 前置需求
- Node.js 20.19+、22.12+ 或 24+
- npm v10+
- MongoDB（本機或雲端）

### 三步驟啟動

```bash
# 1. 複製專案
git clone https://github.com/Charmying/restaurant-ordering-system
cd restaurant-ordering-system

# 2. 啟動後端
cd backend/node-api
npm install
cp .env.example .env
# 編輯 .env，填入 MongoDB URI 與 JWT secret
npm run start
# API 執行於 http://localhost:4000

# 3. 啟動前端（開新的終端機，從 repo 根目錄執行）
cd frontend/angular-app
npm install
npm run start
# 應用程式執行於 http://localhost:4200
```

---

## 🌟 核心功能

- **📱 QR Code 點餐** — 顧客掃描桌上的 QR Code 瀏覽菜單並下單
- **🎛️ 管理後台** — 管理桌位、訂單、菜單品項、分類、店家資訊、留言板、營業報表與使用者
- **🌍 多語言支援** — 英文與繁體中文；菜單品項與店家資訊都以兩種語言儲存
- **🎨 淺色／深色主題** — 以語意化設計 token 建立的主題系統
- **⚡ 即時更新** — WebSocket 驅動的即時訂單與狀態更新
- **🔒 身分驗證** — JWT access token 與 refresh token，搭配角色權限控管

---

## 🛠️ 技術堆疊

### 前端
- Angular 21（獨立元件、signals）
- Tailwind CSS v4
- @ngx-translate/core
- Socket.IO client

### 後端
- NestJS 11
- MongoDB + Mongoose
- JWT + Passport.js
- Socket.IO
- Swagger/OpenAPI

---

## 📚 文件

### 🚀 入門指南
- [前端設定](./frontend/docs/SETUP.zh-TW.md) — 前端開發環境
- [後端設定](./backend/docs/SETUP.zh-TW.md) — 後端開發環境

### 🏗️ 架構
- [系統文件](./docs/README.zh-TW.md) — 跨前後端的系統文件
- [前端總覽](./frontend/README.zh-TW.md) — 用戶端應用（`angular-app` 等）
- [後端總覽](./backend/README.zh-TW.md) — 伺服器應用（`node-api` 等）

### 📖 開發指南
- [色彩系統](./docs/color-system.zh-TW.md) — 設計 token 與主題
- [i18n 命名慣例](./docs/architecture/i18n-naming.zh-TW.md) — 翻譯鍵的命名方式
- [功能導覽](./docs/page-function-description/page-function-description.zh-TW.md) — 各頁面功能簡介
- [API 參考](./backend/docs/API.zh-TW.md) — REST 端點與規則
- [WebSocket 事件](./backend/docs/WEBSOCKET.zh-TW.md) — 即時事件規格

### 🔐 安全與維運
- [認證與授權](./backend/docs/AUTH.zh-TW.md) — 登入、token 與角色權限
- [資料庫設計](./backend/docs/DATABASE.zh-TW.md) — 集合、schema 與索引
- [維運手冊](./backend/docs/OPERATIONS.zh-TW.md) — 部署與維護

---

## 📁 專案結構

```text
restaurant-ordering-system/
├── backend/
│   ├── docs/                    # 後端工程文件
│   ├── node-api/                # NestJS 服務（原始碼、package.json）
│   └── README.zh-TW.md
├── frontend/
│   ├── docs/                    # 前端設定與依賴套件文件
│   ├── angular-app/             # Angular 用戶端（原始碼、package.json）
│   └── README.zh-TW.md
├── docs/                        # 系統層級文件
│   ├── architecture/
│   └── README.zh-TW.md
├── LICENSE
└── README.zh-TW.md
```
