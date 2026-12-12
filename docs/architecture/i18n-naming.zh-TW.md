# i18n 命名慣例

[English](./i18n-naming.md) | **繁體中文**

## 原則

1. **鍵描述結構，而不是 UI 文案**

    - 鍵說明文字出現的位置與用途，而不是文字內容

2. **不要使用可見文字作為鍵**

    - ❌ `home.customerOrdering`
    - ✅ `page.home.entry.customer`

3. **依層級分組**

    - `layout.*` — 共用的版面結構
    - `common.*` — 共用的 UI 動作、狀態與訊息
    - `features.*` — 各功能的文字
    - `language.*` — 語言切換標籤

4. **鍵本身就要能說明用途**

    - 不用看畫面就知道鍵用在哪裡

---

## 結構

```text
layout.{component}.{element}
common.{action|status|message}
features.{domain}.{section}.{element}
language.{section}.{element}
```

---

## 範例

### Layout（跨頁面共用）
```text
layout.header.title
```

### Common（共用動作與狀態）
```text
common.cancel
common.save
common.processing
common.noData
```

### Feature（功能）
```text
features.home.hero.title
features.home.hero.subtitle
features.home.entry.customer.title
features.home.entry.customer.description
features.home.entry.admin.title
features.home.entry.admin.description
```

---

## 在模板中使用

```html
<div>
  {{ 'layout.header.title' | translate }}
</div>

<button>
  {{ 'features.home.entry.customer.title' | translate }}
  <small>{{ 'features.home.entry.customer.description' | translate }}</small>
</button>
```

---

## 命名衝突

如果一個鍵可能屬於多個領域，優先選擇：

1. `common.*`：只用於各處共用的 UI 動作、狀態與訊息
2. `layout.*`：屬於共用佈局元件時
3. `features.*`：其他所有情況（預設）

---

## 目前的語言檔案

- `frontend/angular-app/public/assets/i18n/en.json`
- `frontend/angular-app/public/assets/i18n/zh.json`

---

## 為什麼這很重要

- **可擴展性**：即使有一萬個鍵也能井然有序
- **重構**：修改 UI 文字不必動到程式碼
- **協作**：翻譯人員能看懂使用情境
- **維護**：每個鍵的用途都很明確

---

## 鍵的格式

翻譯鍵都是巢狀的 JSON 物件，鍵名本身不含點。像 `features.home.entry.customer.description` 這樣的鍵是通往字串的路徑；指向物件的鍵（例如 `features.home.entry.customer`）無法單獨翻譯。
