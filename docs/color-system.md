# Color System

**English** | [繁體中文](./color-system.zh-TW.md)

A semantic color system designed for light and dark themes. Tokens are defined as CSS variables in `frontend/angular-app/src/styles.css` and applied via the `data-theme` attribute on `<html>`.

## Core Principles

- **Semantic tokens**: name variables by purpose (e.g., surface, text, border)
- **Theme parity**: every token has both a light and a dark value
- **Consistency**: shared spacing, transitions, and radii
- **Clarity**: keep text readable in every state

---

## Base Tokens

### Surface
```css
--surface: 255 255 255;
--surface-elevated: 245 245 247;
--surface-muted: 235 235 238;
```

### Text
```css
--text-primary: 17 17 17;
--text-secondary: 85 85 85;
```

### Border
```css
--border: 220 220 224;
```

---

## Interactive Elements

### Brand / Accent
```css
--primary: 17 24 39;
--primary-contrast: 255 255 255;
--accent: 59 130 246;
--accent-contrast: 255 255 255;
```

---

## Status Colors

### Destructive
```css
--destructive: 255 59 48;
--destructive-bg: 255 245 244;
```

### Ranking / Pinned (Dashboard)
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

## Effects

### Shadows
- Modals and the dashboard sidebar: `shadow-2xl`
- Cards and buttons: `shadow-lg`, raised with `hover:shadow-md` to `hover:shadow-xl`
- Modal backdrop: `backdrop-blur-sm`

### Transitions
- Duration: `200ms` (fast), `300ms` (standard)
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)`
- Scale: `scale-[1.02]` (hover), `scale-[0.98]` (active)

### Radius
- Layouts use `rounded-lg`, `rounded-xl`, and `rounded-2xl`

### Scrollbar
Scrollbars are 8px wide, with a `--border` thumb on a `--surface` track; Firefox uses `scrollbar-width: thin` with the same colors.

---

## Usage Guidelines

1. **Always use CSS variables** for colors
2. **Prefer semantic names** over color names
3. **Test both themes** before shipping
4. **Check contrast** for important text
5. **Animate** theme switches

---

## Contrast Requirements

- Target **WCAG AA** by default (4.5:1 for normal text, 3:1 for large text)
- Use **text-primary** on surfaces for main content
- Don't use accent colors for long text

---

## Theme Implementation

Themes are driven by CSS variables in `frontend/angular-app/src/styles.css`:

- Light theme: `:root { ... }`
- Dark theme: `[data-theme='dark'] { ... }`

Theme switching is handled by the frontend `ThemeService`, which applies the `data-theme` attribute on `<html>` and persists the user's preference.

---

## Usage Examples

### In Component Styles
```css
.card {
  background-color: rgb(var(--surface-elevated));
  color: rgb(var(--text-primary));
  border: 1px solid rgb(var(--border));
}
```

### In Templates (Tailwind Arbitrary Values)
```html
<div class="bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-primary))]">
  Content
</div>
```
