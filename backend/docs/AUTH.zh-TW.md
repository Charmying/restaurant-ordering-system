# 認證與授權

[English](./AUTH.md) | **繁體中文**

後端使用兩種 JWT（access token 與 refresh token），並以角色階層進行授權。

---

## 設計目標

1. 以 access token 讓請求認證保持無狀態
2. 以 refresh token 輪替支援長時間登入
3. API 預設拒絕存取，公開路由需明確標記
4. 透過 guard 與 policy 集中檢查角色規則

---

## 認證生命週期

### 登入
`POST /api/auth/login`

- 驗證使用者名稱與密碼
- 以 bcrypt 雜湊比對密碼（12 rounds）
- 簽發 access token 與 refresh token
- 將 refresh token 存入使用者資料

### 更新 Token
`POST /api/auth/refresh`

- 驗證 refresh token 簽章
- 找到使用者，並比對儲存的 refresh token
- 同時輪替 access token 與 refresh token
- 取代已儲存的 refresh token

### 需認證的請求
- `JwtAuthGuard` 驗證 access token
- `JwtStrategy` 確認使用者仍存在
- 路由有角色設定時，由 `RolesGuard` 檢查

### 登出
`POST /api/auth/logout`

- 清除儲存的 refresh token
- 已簽發的 access token 在到期前仍然有效

---

## Token 設定

| Token | Secret 環境變數 | 到期環境變數 | 預設 |
|---|---|---|------|
| Access | `JWT_ACCESS_SECRET` | `JWT_ACCESS_EXPIRES_IN` | `24h` |
| Refresh | `JWT_REFRESH_SECRET` | `JWT_REFRESH_EXPIRES_IN` | `30d` |

環境變數驗證規定每個 secret 至少 32 個字元。

---

## JWT Payload

```typescript
interface JwtPayload {
  userId: string;
  username: string;
  role: 'employee' | 'manager' | 'superadmin';
}
```

---

## 授權模型

角色階層（`ROLE_HIERARCHY`）：

- `employee` = 1
- `manager` = 2
- `superadmin` = 3

權限檢查：

```text
hasSufficientRole(userRole, requiredRole)
=> ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[requiredRole]
```

---

## Guard 行為

### `JwtAuthGuard`（全域）
- 套用到所有未標記 `@Public()` 的路由
- 從 `Authorization` 標頭讀取 bearer token

### `RolesGuard`（全域）
- 在 auth guard 之後執行
- 路由沒有 `@Roles(...)` metadata 時直接通過
- 若有設定角色，使用者依角色階層判斷後，必須至少符合其中一個

---

## 裝飾器

- `@Public()` — 略過 JWT guard
- `@Roles(...roles)` — 設定路由需要的角色
- `@ManagerOnly()` — `@Roles(manager)` 的簡寫
- `@CurrentUser(field?)` — 取得 JWT payload 或其中的欄位

---

## 安全措施

| 措施 | 實作 |
|---|------|
| 密碼雜湊 | bcrypt pre-save hook（12 rounds） |
| 隱藏敏感欄位 | `password` 與 `refreshToken` 使用 `select: false` |
| 輸出過濾 | user schema `toJSON` 移除敏感欄位 |
| Refresh token 失效 | 登出時移除儲存的 refresh token |
| Refresh 輪替 | refresh 端點簽發並儲存新的 refresh token |
| HTTP 標頭強化 | Helmet middleware |
| CORS | 依設定產生的 origin 允許清單 |

---

## 維運建議

1. 生產環境請縮短 access token 的有效期限
2. 使用高強度的隨機 secret，並存放在 secret 管理服務
3. 在預定的維護時段輪替 JWT secret
4. 監控 401/403 是否激增，這可能是攻擊的徵兆
