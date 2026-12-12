# WebSocket Events

**English** | [繁體中文](./WEBSOCKET.zh-TW.md)

The backend sends real-time events over Socket.IO (`@nestjs/websockets`).

---

## Connection Details

| Key | Value |
|---|---|
| Namespace | `/events` |
| Transport | Socket.IO |
| CORS | `origin: true` |
| Auth | None (broadcast channel) |
| Direction | Server → client only |

Client example:

```typescript
import { io } from 'socket.io-client';

const socket = io('http://localhost:4000/events');
socket.on('connect', () => console.log(socket.id));
```

---

## How Events Are Sent

Events are sent from two places:

1. `EventsService.emit(...)` (used by the menu and users services)
2. `EventsGateway.emit(...)` (used directly by the orders, tables, messages, and service-calls services)

Both end up calling:

```text
server.emit(eventName, payload)
```

Events aren't split into rooms yet.

---

## Events

### Order
| Event | Payload | Trigger |
|---|---|---|
| `order:created` | full order object | order created |
| `order:served` | full order object | order served |
| `order:completed` | full order object | order completed |
| `order:cancelled` | full order object | order cancelled |

### Table
| Event | Payload | Trigger |
|---|---|---|
| `table:activated` | `{ tableNumber }` | table opened |
| `table:checkoutStarted` | `{ tableNumber }` | checkout started |
| `table:checkoutCompleted` | `{ tableNumber }` | checkout completed |
| `table:forceReset` | `{ tableNumber }` | table force reset |

### Menu
| Event | Payload | Trigger |
|---|---|---|
| `menu.created` | `{ id, name }` | menu item created |
| `menu.updated` | `{ id }` | menu item updated |
| `menu.deleted` | `{ id }` | menu item deleted |

### User
| Event | Payload | Trigger |
|---|---|---|
| `user.created` | `{ id, username, role }` | user created |
| `user.deleted` | `{ id }` | user deleted |

### Message
| Event | Payload | Trigger |
|---|---|---|
| `newMessage` | full message object | message created |
| `messageUpdated` | full message object | message edited |
| `messagePinned` | full message object | message pinned or unpinned |
| `messageDeleted` | `{ id }` | message deleted |
| `allMessagesDeleted` | `{}` | all messages deleted |

### Service Call
| Event | Payload | Trigger |
|---|---|---|
| `serviceCall` | full service call object | service call created or updated |
| `serviceCallHandled` | full service call object | service call handled |

---

## Client Integration Guidelines

1. Events sent while a client is disconnected are not replayed, so refetch state from the API after reconnecting.
2. Treat payload shapes as a versioned contract, and announce breaking changes in the release notes.
3. For dashboards, combine event subscriptions with periodic API refreshes.
4. Ignore unknown events safely, so new events don't break older clients.
