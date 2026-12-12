# 後端依賴套件

[English](./DEPENDENCIES.md) | **繁體中文**

本文件說明每個依賴存在的原因，以及新增依賴的規則。NestJS 服務的依賴宣告在 **`backend/node-api/package.json`**；日後若新增其他後端（例如 `java-api/`），各自維護自己的依賴清單。

---

## 執行階段依賴

### 平台
- `@nestjs/common`、`@nestjs/core`、`@nestjs/platform-express`
    - 框架執行環境、DI，以及 controller/guard/filter/interceptor 等基礎元件

### 設定
- `@nestjs/config`
    - 在服務中以型別安全的方式讀取設定
- `joi`
    - 啟動時驗證環境變數

### 資料層
- `@nestjs/mongoose`、`mongoose`
    - schema 定義、模型注入、查詢與聚合

### 認證
- `@nestjs/jwt`、`@nestjs/passport`、`passport`、`passport-jwt`
    - JWT 簽署與驗證，以及認證策略整合

### 即時
- `@nestjs/websockets`、`@nestjs/platform-socket.io`、`socket.io`
    - 透過 `/events` 命名空間廣播伺服器事件

### API 文件
- `@nestjs/swagger`
    - 產生 OpenAPI 規格與 Swagger UI

### 安全與驗證
- `bcryptjs`
    - 密碼雜湊
- `helmet`
    - HTTP 標頭強化
- `class-validator`、`class-transformer`
    - DTO 驗證與請求轉換

### 工具
- `qrcode`
    - 開桌時產生 QR Code 圖片
- `uuid`
    - 產生開桌 token
- `reflect-metadata`、`rxjs`
    - NestJS 執行環境所需

---

## 開發依賴

### 工具鏈
- `@nestjs/cli`、`@nestjs/schematics`
- `typescript`、`ts-node`、`tsconfig-paths`

### 程式碼品質
- `eslint`、`@eslint/js`、`typescript-eslint`
- `prettier`、`eslint-config-prettier`、`eslint-plugin-prettier`
- `globals`

### 測試
- `@nestjs/testing`、`jest`、`ts-jest`、`supertest`

### 型別定義
- 執行階段函式庫與測試工具的 `@types/*` 套件

---

## 新增依賴的規則

1. 只在確實缺少某項能力時新增依賴，不為了方便而加
2. 優先選擇成熟且持續維護的函式庫
3. 避免重疊：同一需求不引入第二個函式庫
4. 執行階段依賴越少越好，以降低安全與升級風險
5. 每個新依賴都要記錄：
    - 為什麼現有程式碼不夠用
    - 在哪裡使用
    - 預期的長期維護負擔

---

## 升級策略

1. 以小而單一目的的 PR 升級依賴
2. 執行：
    - lint
    - 單元測試
    - e2e 測試（端點行為可能改變時）
3. 重新驗證：
    - 認證流程
    - 初始資料流程
    - WebSocket 事件發送
4. 行為或設定有變更時，更新文件
