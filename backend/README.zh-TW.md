# 後端總覽

[English](./README.md) | **繁體中文**

本資料夾存放 HTTP 與即時通訊服務。目前的服務是 **`node-api/`**（NestJS + MongoDB），日後可在旁邊新增其他服務，例如 `java-api/`。

---

## 文件

| 位置 | 內容 |
|------|------|
| [`docs/`](./docs/README.zh-TW.md) | **node-api** 的工程文件（API、資料庫、認證、WebSocket、維運）；其他服務各自建立文件，並從這裡連結 |
| [`node-api/README.zh-TW.md`](./node-api/README.zh-TW.md) | NestJS 套件總覽與快速開始 |

除非另有註明，`docs/SETUP.zh-TW.md` 中的指令都在 **`node-api/`** 目錄執行。

---

## 快速開始（Node API）

```bash
cd node-api
npm install
cp .env.example .env
# 編輯 .env
npm run start:dev
```

詳見 [`docs/SETUP.zh-TW.md`](./docs/SETUP.zh-TW.md)。
