# 後端文件

[English](./README.md) | **繁體中文**

## 範圍

本目錄說明現行的 **`node-api/`** 服務（NestJS、MongoDB、Socket.IO），是**這份程式碼**的工程參考，**不是**適用於未來所有後端的通用規格。

新增 **`java-api/`**、**`python-api/`** 等服務時，請在該目錄建立 **`docs/`**（或同等結構），說明該技術堆疊的設定、結構與依賴，並從 **[`../README.zh-TW.md`](../README.zh-TW.md)** 加上連結，必要時也可從本檔連結。若多個服務必須遵守**同一套 HTTP 或即時事件規格**，請把**規格本身**放在 repo 根目錄的 **`docs/`**（例如 OpenAPI 檔或事件清單），各 `*/docs` 則只說明**該服務的實作**。

---

## 📚 文件索引

### 🚀 入門指南
- [**後端設定**](./SETUP.zh-TW.md) — 本機開發環境、環境變數與疑難排解
- [**後端依賴套件**](./DEPENDENCIES.zh-TW.md) — 各執行階段與開發依賴的用途

### 🏗️ 架構與設計
- [**系統架構**](./ARCHITECTURE.zh-TW.md) — 系統設計、模組界線與架構模式
- [**資料庫設計**](./DATABASE.zh-TW.md) — Schema、索引與狀態生命週期

### 🔌 API 與整合
- [**API 參考**](./API.zh-TW.md) — 回應格式、存取權限與所有端點
- [**認證與授權**](./AUTH.zh-TW.md) — 登入與 token 流程，以及角色權限控管
- [**WebSocket 事件**](./WEBSOCKET.zh-TW.md) — 即時事件與 payload 格式

### 🌱 資料管理
- [**資料庫初始資料**](./SEED.zh-TW.md) — 啟動時寫入的初始資料，以及如何手動執行

### 🚀 維運與部署
- [**維運手冊**](./OPERATIONS.zh-TW.md) — 部署、事故處理與監控

---

## 🔍 依角色快速導覽

### 後端開發者
1. [後端設定](./SETUP.zh-TW.md) — 建立開發環境
2. [系統架構](./ARCHITECTURE.zh-TW.md) — 了解系統設計
3. [API 參考](./API.zh-TW.md) — 了解 API 的慣例
4. [資料庫設計](./DATABASE.zh-TW.md) — 了解資料模型與關聯

### 前端開發者
1. [API 參考](./API.zh-TW.md) — 了解可用的端點與資料格式
2. [認證與授權](./AUTH.zh-TW.md) — 了解認證流程與 token 處理方式
3. [WebSocket 事件](./WEBSOCKET.zh-TW.md) — 實作即時功能
4. [系統架構](./ARCHITECTURE.zh-TW.md) — 了解後端的設計模式

### DevOps 工程師
1. [維運手冊](./OPERATIONS.zh-TW.md) — 部署與生產環境作業流程
2. [後端設定](./SETUP.zh-TW.md) — 環境設定與需求
3. [後端依賴套件](./DEPENDENCIES.zh-TW.md) — 套件需求與版本
4. [資料庫設計](./DATABASE.zh-TW.md) — 集合與索引

### QA 工程師
1. [API 參考](./API.zh-TW.md) — 測試時對照的端點與規則
2. [認證與授權](./AUTH.zh-TW.md) — 需要驗證的角色與存取規則
3. [資料庫初始資料](./SEED.zh-TW.md) — 預設帳號與初始資料
4. [後端設定](./SETUP.zh-TW.md) — 執行測試的指令

---

## 📖 文件原則

- **與程式碼同步** — 程式碼更新時，文件一起更新
- **實用範例** — 程式碼片段與實際用法
- **彼此連結** — 相關文件互相連結
- **版本一致** — 文件中的版本與程式碼一致

---

## 🔗 相關文件

### 系統層級文件
- [系統文件](../../docs/README.zh-TW.md) — 跨前後端的系統文件
- [色彩系統](../../docs/color-system.zh-TW.md) — 設計 token 與 UI 指南
- [i18n 命名慣例](../../docs/architecture/i18n-naming.zh-TW.md) — 翻譯鍵的命名方式

### 前端文件
- [前端總覽](../../frontend/README.zh-TW.md) — 前端應用索引
- [前端設定](../../frontend/docs/SETUP.zh-TW.md) — 前端開發設定
- [前端依賴套件](../../frontend/docs/DEPENDENCIES.zh-TW.md) — 各前端套件的用途

### 外部參考
- [NestJS 文件](https://docs.nestjs.com/) — 框架參考與模式
- [MongoDB 文件](https://www.mongodb.com/docs/) — 資料庫參考與優化
- [Socket.IO 文件](https://socket.io/docs/) — 即時通訊參考
- [JWT.io](https://jwt.io/) — JSON Web Token 介紹與除錯工具
