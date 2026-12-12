# WebSocket 事件

[English](./WEBSOCKET.md) | **繁體中文**

後端透過 Socket.IO（`@nestjs/websockets`）傳送即時事件。

---

## 連線資訊

| 鍵 | 值 |
|---|------|
| 命名空間 | `/events` |
| 傳輸 | Socket.IO |
| CORS | `origin: true` |
| 認證 | 無（廣播頻道） |
| 方向 | 僅伺服器 → 用戶端 |

用戶端範例：

```typescript
import { io } from 'socket.io-client';

const socket = io('http://localhost:4000/events');
socket.on('connect', () => console.log(socket.id));
```

---

## 事件發送方式

事件從兩個地方送出：

1. `EventsService.emit(...)`（menu 與 users 服務使用）
2. `EventsGateway.emit(...)`（orders、tables、messages、service-calls 服務直接使用）

兩者最後都會呼叫：

```text
server.emit(eventName, payload)
```

目前沒有依房間（room）分流事件。

---

## 事件清單

### 訂單
| 事件 | Payload | 觸發 |
|---|---|------|
| `order:created` | 完整訂單物件 | 訂單建立 |
| `order:served` | 完整訂單物件 | 訂單出菜 |
| `order:completed` | 完整訂單物件 | 訂單完成 |
| `order:cancelled` | 完整訂單物件 | 訂單取消 |

### 桌位
| 事件 | Payload | 觸發 |
|---|---|------|
| `table:activated` | `{ tableNumber }` | 開桌 |
| `table:checkoutStarted` | `{ tableNumber }` | 開始結帳 |
| `table:checkoutCompleted` | `{ tableNumber }` | 完成結帳 |
| `table:forceReset` | `{ tableNumber }` | 強制重設桌位 |

### 菜單
| 事件 | Payload | 觸發 |
|---|---|------|
| `menu.created` | `{ id, name }` | 新增菜單品項 |
| `menu.updated` | `{ id }` | 更新菜單品項 |
| `menu.deleted` | `{ id }` | 刪除菜單品項 |

### 使用者
| 事件 | Payload | 觸發 |
|---|---|------|
| `user.created` | `{ id, username, role }` | 新增使用者 |
| `user.deleted` | `{ id }` | 刪除使用者 |

### 留言
| 事件 | Payload | 觸發 |
|---|---|------|
| `newMessage` | 完整留言物件 | 新增留言 |
| `messageUpdated` | 完整留言物件 | 編輯留言 |
| `messagePinned` | 完整留言物件 | 置頂或取消置頂留言 |
| `messageDeleted` | `{ id }` | 刪除留言 |
| `allMessagesDeleted` | `{}` | 刪除所有留言 |

### 服務鈴
| 事件 | Payload | 觸發 |
|---|---|------|
| `serviceCall` | 完整服務呼叫物件 | 建立或更新服務呼叫 |
| `serviceCallHandled` | 完整服務呼叫物件 | 服務呼叫已處理 |

---

## 用戶端整合指南

1. 斷線期間送出的事件不會重送，重新連線後請透過 API 重新取得狀態
2. 將 payload 結構視為有版本的規格，破壞性變更須在發布說明中公告
3. 儀表板類的介面，請在訂閱事件之外，定期透過 API 重新同步資料
4. 安全地忽略未知事件，避免新事件影響舊版用戶端
