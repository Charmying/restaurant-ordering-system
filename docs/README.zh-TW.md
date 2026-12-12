# 系統文件

[English](./README.md) | **繁體中文**

適用於整個餐廳點餐系統（前端與後端）的文件。

---

## 🎯 目的

本目錄涵蓋：

- **設計系統** — 色彩 token 與主題
- **慣例** — 翻譯鍵的命名方式
- **功能導覽** — 各頁面功能說明與截圖
- **文件導覽** — 前後端文件的位置

---

## 📚 文件索引

### 設計系統
- [**色彩系統**](./color-system.zh-TW.md) — 語意化色彩 token、主題指南與設計原則

### 架構
- [**i18n 命名慣例**](./architecture/i18n-naming.zh-TW.md) — 翻譯鍵的命名與組織方式

---

## 🔍 依角色快速導覽

### 前端開發者
1. [前端總覽](../frontend/README.zh-TW.md) — 用戶端應用（`angular-app` 等）
2. [色彩系統](./color-system.zh-TW.md) — 設計 token 與主題
3. [i18n 命名慣例](./architecture/i18n-naming.zh-TW.md) — 翻譯鍵的命名方式
4. [前端設定](../frontend/docs/SETUP.zh-TW.md) — 本機開發環境

### 後端開發者
1. [後端總覽](../backend/README.zh-TW.md) — 伺服器應用（`node-api` 等）
2. [API 參考](../backend/docs/API.zh-TW.md) — REST 端點與規則
3. [資料庫設計](../backend/docs/DATABASE.zh-TW.md) — 集合、schema 與索引
4. [認證與授權](../backend/docs/AUTH.zh-TW.md) — 登入、token 與角色權限

### 全端開發者
建議閱讀順序：
1. [系統概覽](../README.zh-TW.md) — 系統全貌
2. [色彩系統](./color-system.zh-TW.md) — 一致的介面色彩
3. [i18n 命名慣例](./architecture/i18n-naming.zh-TW.md) — 翻譯鍵的命名方式
4. [前端總覽](../frontend/README.zh-TW.md) — 前端應用的組織方式
5. [後端總覽](../backend/README.zh-TW.md) — 後端服務的組織方式
6. [API 參考](../backend/docs/API.zh-TW.md) — 前後端如何串接

### DevOps 工程師
從這裡開始：
1. [維運手冊](../backend/docs/OPERATIONS.zh-TW.md) — 部署與維護
2. [後端設定](../backend/docs/SETUP.zh-TW.md) — 環境設定
3. [前端設定](../frontend/docs/SETUP.zh-TW.md) — 前端建置設定

---

## 📖 文件原則

- **與程式碼同步** — 程式碼更新時，文件一起更新
- **實用範例** — 程式碼片段與實際用法
- **彼此連結** — 相關文件互相連結
- **版本一致** — 文件中的版本與程式碼一致

---

## 🔗 外部參考

### 官方文件
- [Angular 文件](https://angular.dev/docs) — 前端框架參考
- [NestJS 文件](https://docs.nestjs.com/) — 後端框架參考
- [MongoDB 文件](https://www.mongodb.com/docs/) — 資料庫參考
- [Tailwind CSS](https://tailwindcss.com/docs) — 樣式框架參考

### 標準與規範
- [REST API 設計](https://restfulapi.net/) — REST API 設計原則
- [WCAG 無障礙](https://www.w3.org/WAI/WCAG21/quickref/) — 網頁無障礙指南
