# 前端依賴套件

[English](./DEPENDENCIES.md) | **繁體中文**

本文件整理 **`frontend/angular-app/package.json`** 宣告的依賴，以及它們在 Angular 應用中的用途。若日後新增其他前端應用（例如 React），各應用會有自己的 manifest；請擴充本文件，或在 `frontend/docs/` 新增對應的說明。

---

## 執行階段依賴

### Angular 核心
- **@angular/common** — 常用的 directive、pipe 與 HTTP 工具
- **@angular/compiler** — 模板編譯
- **@angular/core** — Angular 核心執行環境
- **@angular/forms** — 模板驅動表單與響應式表單
- **@angular/platform-browser** — 在瀏覽器中執行應用程式
- **@angular/router** — 路由、佈局組合與延遲載入

### 國際化
- **@ngx-translate/core** — 翻譯服務與 pipe（使用 JSON 翻譯檔）

### 即時通訊
- **socket.io-client** — 接收後端 `/events` 命名空間的即時更新

### 工具
- **rxjs** — 響應式串流（與 signals 互通、處理非同步資料）
- **tslib** — TypeScript 執行階段輔助函式

---

## 工具與建置依賴

### 建置系統
- **@angular/build** — 應用程式建置器（以 esbuild 為基礎）
- **@angular/cli** — Angular CLI
- **@angular/compiler-cli** — AOT 編譯器

### 樣式
- **tailwindcss** — utility-first CSS (v4)
- **@tailwindcss/postcss** — Tailwind v4 PostCSS 整合
- **postcss** — CSS 轉換管線

### 測試
- **jsdom** — 單元測試的 DOM 實作
- **vitest** — 單元測試執行器

### 語言
- **typescript** — TypeScript 編譯器

---

## 套件管理器

- **npm@10.9.4** — `packageManager` 中固定的套件管理器版本
