import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const exportedTheme = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'design-tokens', 'tailwind.theme.json'), 'utf-8')
);
const tokenExtend = exportedTheme.theme?.extend || {};

/** @type {import('tailwindcss').Config} */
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
