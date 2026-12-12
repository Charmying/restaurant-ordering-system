# Angular 應用

[English](./README.md) | **繁體中文**

餐廳點餐系統的 Angular 21 前端，使用獨立元件、signal 狀態管理與路由驅動的佈局。

---

## 🚀 快速開始

```bash
npm install
npm start
# 應用程式執行於 http://localhost:4200
```

---

## 🏗️ 架構重點

### Angular 寫法
- **獨立元件** — 不使用 NgModule，每個元件自行宣告 imports
- **Signal 狀態** — 狀態以 Angular signals 管理
- **路由驅動佈局** — 每組路由都在對應的佈局元件中呈現
- **型別安全** — 嚴格的 TypeScript 與 Angular 模板檢查

### 程式碼組織
- **功能導向結構** — 每個功能都有自己的資料夾
- **關注點分離** — 元件負責畫面、服務管理狀態、presenter 負責格式化資料
- **共用工具** — 純函式與可重用的邏輯
- **核心元件** — 可重用的 UI 元件

---

## 🛣️ 路由與佈局

路由以巢狀方式放在佈局元件之下：

### 路由結構
```text
/                    → NormalLayoutComponent → HomeComponent
/order               → OrderLayoutComponent → OrderComponent
/order/checkout      → OrderLayoutComponent → CheckoutComponent (延遲載入)
/login               → NormalLayoutComponent → LoginComponent
/dashboard           → AdminLayoutComponent → DashboardShell → 導向 /dashboard/tables
/dashboard/*         → AdminLayoutComponent → DashboardShell → 延遲載入功能
```

### 佈局元件
- **NormalLayout** — 首頁與登入頁
- **OrderLayout** — 顧客點餐流程，有專屬的頁首與購物車
- **AdminLayout** — 店員後台，含側邊欄導覽

---

## 📁 專案結構

```text
frontend/
├── docs/                                 # 前端文件
│   ├── README.zh-TW.md                   # 文件索引
│   ├── DEPENDENCIES.zh-TW.md             # npm 依賴套件
│   └── SETUP.zh-TW.md                    # 開發設定
└── angular-app/                          # Angular 應用程式
    ├── docs/
    │   ├── README.zh-TW.md               # 文件索引
    │   └── I18N.zh-TW.md                 # 國際化指南
    ├── public/                           # 靜態資源
    │   └── assets/
    │       └── i18n/                     # 翻譯檔案（en.json、zh.json）
    ├── src/
    │   ├── app/
    │   │   ├── core/                     # 核心基礎設施
    │   │   │   ├── admin-layout/         # 後台佈局
    │   │   │   ├── normal-layout/        # 一般頁面佈局
    │   │   │   ├── order-layout/         # 顧客點餐佈局
    │   │   │   ├── components/           # 對話框、主題與語言切換
    │   │   │   ├── composables/          # useTheme
    │   │   │   ├── config/               # API 基礎網址
    │   │   │   ├── guards/               # 路由守衛
    │   │   │   └── services/             # API、認證、Socket.IO、主題、語言
    │   │   ├── features/                 # 功能模組
    │   │   │   ├── dashboard/            # 後台外框與導覽
    │   │   │   ├── home/                 # 首頁
    │   │   │   ├── login/                # 登入頁
    │   │   │   ├── order/                # 顧客點餐
    │   │   │   ├── table-management/     # 桌位管理
    │   │   │   ├── order-management/     # 訂單管理
    │   │   │   ├── menu-management/      # 菜單管理
    │   │   │   ├── category-management/  # 分類管理
    │   │   │   ├── store-info/           # 店家資訊
    │   │   │   ├── message-board/        # 員工留言板
    │   │   │   ├── business-reports/     # 營業報表
    │   │   │   └── user-management/      # 使用者管理
    │   │   ├── shared/                   # 共用元件、型別與工具
    │   │   ├── app.config.ts             # 應用程式設定
    │   │   ├── app.routes.ts             # 路由定義
    │   │   └── app.ts                    # 根元件
    │   ├── environments/                 # 環境設定
    │   ├── index.html                    # HTML 入口點
    │   ├── main.ts                       # 應用程式入口點
    │   └── styles.css                    # 全域樣式與設計 token
    ├── angular.json                      # Angular CLI 設定
    ├── package.json                      # 依賴套件
    └── README.zh-TW.md                   # 本文件
```

### 功能結構
大多數功能採用相同的結構：

```text
feature-name/
├── feature-name.component.ts             # UI 元件邏輯
├── feature-name.component.html           # 元件模板
├── feature-name.component.scss           # 元件樣式
├── feature-name.service.ts               # 狀態管理
├── feature-name.presenter.ts             # 資料格式化
└── feature-name.types.ts                 # 型別定義
```

---

## 🎨 設計系統與主題

### 語意化色彩系統
語意化色彩 token 以 CSS 變數定義在 `src/styles.css`：

- **Surface Tokens** — 不同層級的背景色
- **Text Tokens** — 依強調程度區分的文字色彩
- **Interactive Tokens** — 品牌色、強調色與互動狀態
- **Status Tokens** — 成功、警告、錯誤與資訊的語意色彩

### 主題實作
- **淺色／深色主題** — 每個語意 token 都有淺色與深色兩種值
- **主題切換** — 瀏覽器支援時，以 View Transitions API 切換主題
- **記住偏好** — 選擇的主題存在 localStorage；首次造訪時依系統設定
- **CSS 變數** — 主題值以 CSS 自訂屬性定義

### 樣式架構
- **Tailwind CSS v4** — utility-first 樣式，搭配自訂設計 token
- **元件樣式** — 只作用於元件內的 SCSS
- **全域樣式** — 設計 token 與基礎樣式放在 `styles.css`
- **響應式設計** — 行動優先的響應式斷點

---

## 🌍 國際化（i18n）

### 翻譯系統
- **@ngx-translate/core** — 以 JSON 檔管理翻譯
- **結構化鍵** — 鍵描述文字的位置，而不是內容
- **記住語言** — 選擇的語言存在 localStorage
- **備用語言** — 缺少的翻譯會改用中文

### 翻譯資源
```text
public/assets/i18n/
├── en.json           # 英文翻譯
└── zh.json           # 中文翻譯
```

### 鍵的結構
翻譯鍵依層級分組：
- `layout.*` — 共用的版面結構
- `common.*` — 共用動作與訊息
- `features.*` — 各功能的文字
- `language.*` — 語言切換標籤

### 實作範例
```typescript
// 在模板中使用
{{ 'layout.header.title' | translate }}

// 在程式中使用
this.translate.instant('features.order.addToCart')
```

---

## 🔧 開發流程

```bash
# 安裝依賴套件
npm install

# 啟動開發伺服器
npm start

# 建置生產版本
npm run build

# 執行測試
npm test
```

---

## 📊 狀態管理

### Signal 架構
- **元件狀態** — 元件內部狀態以 signals 管理
- **服務狀態** — 共用狀態由服務管理
- **衍生狀態** — 以 `computed()` 推導的值
- **Effects** — 副作用在 `effect()` 中執行

### 資料流模式
1. **元件 → 服務** — 使用者動作觸發服務方法
2. **服務 → API** — 服務處理後端通訊
3. **服務 → 元件** — Signals 更新元件狀態
4. **元件 → 畫面** — 模板隨 signal 變化更新

---

## 🔌 API 整合

### HTTP 通訊
- **HttpClient** — 所有 REST 呼叫都透過 Angular 的 `HttpClient`
- **型別化回應** — API 回應都有型別
- **錯誤處理** — 由 `ApiService` 統一拆解回應、設定逾時並整理錯誤
- **認證攔截器** — 附加 access token，遇到 401 時更新 token 並重試一次

### 即時更新
- **WebSocket 整合** — 即時訂單與狀態更新
- **事件處理** — `EventsWsService` 把 Socket.IO 事件轉成 RxJS 串流，供各功能的服務訂閱
- **連線管理** — 以 signal 追蹤連線狀態，由 Socket.IO 自動重連

---

## 🎯 效能

### 打包大小
- **延遲載入** — 結帳頁與每個後台頁面都依路由延遲載入
- **生產建置** — Angular CLI 的生產建置會進行 tree shaking 與壓縮

### 執行階段效能
- **細粒度更新** — signals 只更新有變動的部分
- **OnPush 策略** — 元件使用 OnPush 變更偵測
- **圖片載入** — 圖片延遲載入

---

## 📚 相關文件

### 前端文件
- [**前端設定**](../docs/SETUP.zh-TW.md) — 本機開發、指令與疑難排解
- [**前端依賴套件**](../docs/DEPENDENCIES.zh-TW.md) — 各 npm 套件的用途
- [**i18n 設定指南**](./docs/I18N.zh-TW.md) — ngx-translate 的設定方式

### 系統文件（repo 根目錄）
- [**系統文件**](../../docs/README.zh-TW.md) — 跨前後端的系統文件
- [**色彩系統**](../../docs/color-system.zh-TW.md) — 設計 token 與主題
- [**i18n 命名慣例**](../../docs/architecture/i18n-naming.zh-TW.md) — 翻譯鍵的命名方式
- [**功能導覽**](../../docs/page-function-description/page-function-description.zh-TW.md) — 各頁面功能簡介

### 後端文件
- [**Node API**](../../backend/node-api/README.zh-TW.md) — NestJS 服務總覽
- [**API 參考**](../../backend/docs/API.zh-TW.md) — 所有端點與規則
- [**WebSocket 事件**](../../backend/docs/WEBSOCKET.zh-TW.md) — 即時事件
