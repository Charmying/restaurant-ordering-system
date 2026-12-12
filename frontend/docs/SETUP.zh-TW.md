# 前端設定

[English](./SETUP.md) | **繁體中文**

## Monorepo 結構

Angular 應用位於 **`angular-app/`**（在 repo 的 `frontend/` 底下）。以下所有 `npm` 指令請在該目錄執行：

```bash
cd angular-app
```

套件資訊在 `angular-app/package.json`（其中宣告了 `npm@10.9.4`）。

---

本前端以 Angular CLI 建立，並以 Tailwind CSS 撰寫樣式。

```bash
npx @angular/cli@latest new restaurant-ordering-system
```

建立時的選項：

- 樣式系統：Tailwind CSS
- 伺服器端渲染（SSR）：否
- AI 工具：無

---

## 前置需求

- Node.js 20.19+、22.12+ 或 24+（Angular CLI 21 需要）
- npm（版本固定在 `angular-app/package.json`）
- 支援 ES2022 的現代瀏覽器

---

## 本機開發

```bash
cd angular-app
npm install
npm start
```

開發伺服器預設執行於 `http://localhost:4200/`。

---

## 建置與測試

```bash
cd angular-app
npm run build
npm test
```

---

## 注意事項

- 靜態資源從 `angular-app/public/` 提供（於 `angular-app/angular.json` 設定）
- 設計 token 位於 `angular-app/src/styles.css` 並透過 CSS 變數套用

---

## 疑難排解

### 埠號已被使用
若 4200 埠已被佔用，請執行：

```bash
cd angular-app
npm start -- --port 4201
```

### 建置或安裝錯誤
清除快取並重新安裝依賴：

```bash
cd angular-app
rm -rf node_modules package-lock.json
npm install
```
