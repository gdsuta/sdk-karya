# Theme & Design Tokens

## Part 1 — Compact Token Summary (Budget-Friendly Context)

- **Source of Truth**: `DESIGN.md` (Google Labs `design.md` spec, 0 errors / 0 warnings) → synced to `design-tokens/tailwind.theme.json` → loaded by `tailwind.config.js`.
- **Colors**:
  - `primary`: `#0f172a` (Deep Navy) / `on-primary`: `#fafcff`
  - `secondary`: `#1e3a8a` (Royal Academic Blue) / `on-secondary`: `#ffffff`
  - `accent`: `#facc15` (Tetralogi Gold) / `accent-hover`: `#eab308` / `on-accent`: `#0f172a` / `accent-soft`: `#fae695`
  - `surface`: `#fafcff` (Alabaster) / `surface-card`: `#ffffff` / `surface-muted`: `#e7e9ed` (Cool Stone) / `surface-portal`: `#f1f5f9` (Soft Slate)
  - `ink`: `#0f172a` / `ink-muted`: `#475569`
  - `success`: `#047857` / `success-soft`: `#ecfdf5` / `success-ink`: `#065f46`
  - `warning-soft`: `#fffbeb` / `warning-ink`: `#92400e` / `danger`: `#b91c1c` / `on-semantic`: `#ffffff`
- **Typography**:
  - Display / Headings (`hero-display` 72px, `h1` 48px, `h2` 36px, `h3` 24px): `'Libre Caslon Text', Georgia, serif`
  - Body / UI (`body-md` 16px, `body-sm` 14px, `label-eyebrow` 12px uppercase tracking `0.16em`, `button-label` 14px weight 600): `'Karla', system-ui, sans-serif`
- **Spacing**: `xs` 4px, `sm` 8px, `md` 16px, `lg` 24px, `xl` 32px, `2xl` 48px, `section` 80px, `sidebar` 272px
- **Border Radius**: `sm` 4px, `md` 8px, `lg` 12px, `xl` 16px, `full` 9999px
- **Motion**: `duration-fast` 150ms, `duration-base` 220ms, `duration-slow` 350ms, marquee 26s linear infinite

---

## Part 2 — Raw Source Dumps

### `tailwind.config.js`
```js
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const exportedTheme = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'design-tokens', 'tailwind.theme.json'), 'utf-8')
);
const tokenExtend = exportedTheme.theme?.extend || {};

export default {
  content: ['./index.html', './src/client/**/*.{ts,tsx}'],
  theme: {
    extend: {
      ...tokenExtend,
      spacing: {
        ...(tokenExtend.spacing || {}),
        68: tokenExtend.spacing?.sidebar || '272px',
      },
      transitionDuration: {
        fast: '150ms',
        base: '220ms',
        slow: '350ms',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
```

### `src/client/index.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
    @apply font-body-md bg-surface text-ink;
  }

  h1, h2, h3, .font-serif-display {
    @apply font-h1;
  }
}

@layer components {
  .sdk-btn-primary {
    @apply inline-flex items-center justify-center gap-2 rounded-md bg-accent text-on-accent text-button-label px-6 py-3 hover:bg-accent-hover transition-colors duration-fast shadow-sm;
  }
  .sdk-btn-secondary {
    @apply inline-flex items-center justify-center gap-2 rounded-md bg-surface-muted text-ink text-button-label px-6 py-3 hover:bg-surface-card transition-colors duration-fast shadow-sm;
  }
  .sdk-btn-academic {
    @apply inline-flex items-center justify-center gap-2 rounded-md bg-secondary text-on-secondary text-button-label px-6 py-3 hover:bg-primary transition-colors duration-fast shadow-sm;
  }
  .sdk-eyebrow {
    @apply text-label-eyebrow uppercase text-secondary;
  }
  .sdk-eyebrow-dark {
    @apply text-label-eyebrow uppercase text-accent-soft;
  }
  .sdk-card {
    @apply bg-surface-card text-ink rounded-xl border border-primary/10 shadow-xs transition-all duration-base;
  }
}
```
