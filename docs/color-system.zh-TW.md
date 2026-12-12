# 色彩系統

[English](./color-system.md) | **繁體中文**

為淺色與深色主題設計的語意化色彩系統。Token 以 CSS 變數定義在 `frontend/angular-app/src/styles.css`，並透過 `<html>` 的 `data-theme` 屬性切換。

## 核心原則

- **語意化 token**：依用途命名變數（例如 surface、text、border）
- **主題對等**：每個 token 都有淺色與深色兩種值
- **一致性**：共用的間距、過渡與圓角
- **清晰**：各種狀態下的文字都清楚易讀

---

## 基礎 Token

### Surface（表面）
```css
--surface: 255 255 255;
--surface-elevated: 245 245 247;
--surface-muted: 235 235 238;
```

### Text（文字）
```css
--text-primary: 17 17 17;
--text-secondary: 85 85 85;
```

### Border（邊框）
```css
--border: 220 220 224;
```

---

## 互動元素

### Brand / Accent（品牌／強調）
```css
--primary: 17 24 39;
--primary-contrast: 255 255 255;
--accent: 59 130 246;
--accent-contrast: 255 255 255;
```

---

## 狀態色彩

### Destructive（破壞性操作）
```css
--destructive: 255 59 48;
--destructive-bg: 255 245 244;
```

### Ranking / Pinned（排名／置頂，儀表板）
```css
--rank-1-bg: 254 249 195;
--rank-1-text: 133 77 14;
--rank-2-bg: 229 231 235;
--rank-2-text: 55 65 81;
--rank-3-bg: 254 215 170;
--rank-3-text: 154 52 18;

--pinned-bg: 255 251 235;
--pinned-border: 251 191 36;
--pinned-text: 146 64 14;
--pinned-badge-bg: 254 243 199;
--pinned-badge-text: 120 53 15;
--pinned-icon: 217 119 6;
```

---

## 效果

### Shadows（陰影）
- 對話框與後台側邊欄：`shadow-2xl`
- 卡片與按鈕：`shadow-lg`，hover 時以 `hover:shadow-md` 到 `hover:shadow-xl` 加深
- 對話框背景：`backdrop-blur-sm`

### Transitions（過渡）
- 時長：`200ms`（快速）、`300ms`（標準）
- 緩動：`cubic-bezier(0.4, 0, 0.2, 1)`
- 縮放：`scale-[1.02]`（hover）、`scale-[0.98]`（active）

### Radius（圓角）
- 佈局使用 `rounded-lg`、`rounded-xl` 與 `rounded-2xl`

### Scrollbar（捲軸）
捲軸寬 8px，滑桿使用 `--border`、軌道使用 `--surface`；Firefox 則以 `scrollbar-width: thin` 套用相同顏色。

---

## 使用指南

1. 色彩**一律使用 CSS 變數**
2. **優先使用語意名稱**而非色彩名稱
3. 發布前**測試兩種主題**
4. 重要文字要**檢查對比度**
5. 主題切換時**使用過渡動畫**

---

## 對比度要求

- 預設以 **WCAG AA** 為目標（一般文字 4.5:1，大字 3:1）
- 主要內容在 surface 上使用 **text-primary**
- 長段文字不要使用強調色

---

## 主題實作

主題由 `frontend/angular-app/src/styles.css` 中的 CSS 變數驅動：

- 淺色主題：`:root { ... }`
- 深色主題：`[data-theme='dark'] { ... }`

主題切換由前端 `ThemeService` 處理，它會在 `<html>` 上套用 `data-theme` 屬性並保存使用者的選擇。

---

## 使用範例

### 在元件樣式中
```css
.card {
  background-color: rgb(var(--surface-elevated));
  color: rgb(var(--text-primary));
  border: 1px solid rgb(var(--border));
}
```

### 在模板中（Tailwind 任意值）
```html
<div class="bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-primary))]">
  內容
</div>
```
