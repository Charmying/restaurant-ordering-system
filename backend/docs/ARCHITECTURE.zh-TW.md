# 系統架構

[English](./ARCHITECTURE.md) | **繁體中文**

本文件記錄所有功能共同遵循的後端架構決策。

---

## 技術選擇

| 層級 | 選擇 | 原因 |
|---|---|------|
| 框架 | NestJS 11（Express adapter） | 清楚的模組界線、DI，以及 guard/filter/interceptor 模型 |
| 語言 | TypeScript 5 | DTO 與服務都有型別檢查 |
| 資料庫 | MongoDB + Mongoose | 彈性的文件模型，適合菜單與訂單資料 |
| 認證 | JWT（access + refresh） + Passport | 無狀態 access token 搭配 refresh token 輪替 |
| 即時 | Socket.IO（透過 Nest WebSocket gateway） | 簡單、易於維運的廣播模型 |
| 驗證 | Joi + class-validator | 啟動時驗證設定，並驗證每個請求 |
| API 文件 | Swagger/OpenAPI | 自動產生的規格與互動式 UI |

---

## 原始碼結構

以下路徑皆相對於 **`backend/node-api/`**（NestJS 套件根目錄）。

```text
src/
    main.ts                  # bootstrap、全域 middleware/pipes、swagger、CORS
    app.module.ts            # 模組組合 + 全域 providers
    common/                  # decorators、guards、filters、interceptors、policies
    config/                  # 環境變數驗證
    modules/                 # 功能模組
    seed/                    # 初始資料（啟動時與手動執行）
```

每個功能模組都採用相同的結構：

```text
<feature>/
    dto/                     # 請求格式與驗證規則
    enums/                   # 領域列舉
    schemas/                 # mongoose schemas 與索引
    <feature>.controller.ts  # HTTP 層
    <feature>.service.ts     # 業務邏輯
    <feature>.module.ts      # 依賴注入設定
```

---

## 請求處理流程

請求流程（HTTP）：

```text
HTTP request
    -> Helmet middleware
    -> CORS policy
    -> JwtAuthGuard (除非 @Public)
    -> RolesGuard (當 @Roles metadata 存在時)
    -> ValidationPipe (whitelist + forbidNonWhitelisted + transform)
    -> Controller
    -> Service
    -> TransformInterceptor
    -> HTTP response
```

錯誤流程：

```text
任何拋出的例外
    -> AllExceptionsFilter
    -> 標準化錯誤封裝
```

---

## API 回應封裝

### 成功
```json
{
  "success": true,
  "data": {}
}
```

### 錯誤
```json
{
  "success": false,
  "error": {
    "code": "BAD_REQUEST",
    "message": "Validation failed",
    "details": []
  }
}
```

---

## 全域 Providers

在 `AppModule` 中全域註冊：

| Provider Token | 實作 | 目的 |
|---|---|------|
| `APP_GUARD` | `JwtAuthGuard` | 預設需要認證 |
| `APP_GUARD` | `RolesGuard` | 角色階層授權 |
| `APP_FILTER` | `AllExceptionsFilter` | 統一的錯誤回應格式 |
| `APP_INTERCEPTOR` | `TransformInterceptor` | 統一的成功回應格式 |

---

## 全域規則

- 所有端點都以 `/api` 為前綴（`main.ts`）
- 公開路由必須明確標記 `@Public()`
- 角色需求必須使用 `@Roles(...)` 或 `@ManagerOnly()`
- 所有輸入都必須經過 DTO 驗證
- 業務邏輯放在 service 類別，controller 保持精簡

---

## 即時通訊模型

- 命名空間：`/events`
- 模式：僅伺服器廣播（`server.emit`）
- 目前用戶端無法傳送事件給伺服器

完整事件清單請參閱 [WEBSOCKET.zh-TW.md](./WEBSOCKET.zh-TW.md)。

---

## 設定

- 應用程式啟動前會先驗證環境變數
- 缺少必要變數時，應用程式會在啟動時直接停止
- CORS 允許清單來自 `FRONTEND_URL`（以逗號分隔並去除前後空白），再加上 `http://localhost:4200`

---

## 維護本文件

以下任一項目變更時，請在同一個 PR 更新本文件：

1. 全域 middleware、guard、filter 或 interceptor 的行為
2. API 回應封裝格式
3. 模組層級邊界
4. 即時通訊模式
