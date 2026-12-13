---
version: alpha
name: SDK Karya Singaraja — Architectural Swiss Editorial
description: Blended Architectural Heritage & Modern Swiss Editorial design system for SDK Karya Singaraja (Yayasan Insan Mandiri Denpasar), uniting crisp 1px hairline grids, numbered monospace metadata, and high-contrast serif/obsidian broadsheet craft across the public website and Teacher, Parent, and Student LMS portals.
---

# SDK Karya Singaraja — DESIGN.md

## Overview

**Architectural Heritage meets Modern Swiss Editorial Broadsheet.** Designed to eliminate generic AI-template aesthetics (zero glowing blobs, zero heavy drop shadows, zero repetitive icon-in-circle SaaS cards), this system pairs warm alabaster paper surfaces, razor-thin 1px architectural hairlines, numbered monospace navigation indices, and dramatic classical serif typography with deep obsidian editorial contrast.

Rooted in **SDK TETRALOGI** — *"Terdepan dalam Karakter, Termapan dalam Teknologi"* (*Disiplin · Jujur · Terampil · Mandiri*) — public pages read like an enduring institutional monograph, while authenticated Teacher, Parent, and Student LMS portals deliver calm, flat, razor-sharp productivity workspaces.

## Colors

Built on a **Tetradic (Double-Complementary Rectangle) Color Wheel Harmony** derived from the 360° HTML Color Codes wheel (`htmlcolorcodes.com/color-wheel/`), honoring **SDK TETRALOGI** (*Disiplin · Jujur · Terampil · Mandiri*) while following a disciplined **60-30-10 UI/UX balance**. Every foreground/background pair is verified **WCAG AA+ (≥ 5.9:1, mostly AAA ≥ 7:1)**.

- **Wheel Axis 1 — Academic Sapphire Navy (`217°`, Dominant Cool Anchor):**
  - `primary` (`#0F213D`) & `primary-hover` (`#193561`): Midnight Navy for editorial dark bands, portal sidebar, primary buttons, and architectural footer.
  - `ink` (`#0E1A2B`) & `ink-muted` (`#4A5A70`): Harmonized navy-slate typography tones replacing harsh pure black.
  - `surface-portal` (`#F2F5FA`), `info-soft` (`#EBF2FA`), `info-ink` (`#183B6B`): Calm sapphire-tinted portal workspace and informational badges.
- **Wheel Axis 2 — Tetralogi Gold (`40°`, Direct 180° Complement of `217°`):**
  - `accent` (`#E09F1F`), `accent-hover` (`#EEB949`), `accent-soft` (`#F5CB6C`): Prestige warm gold for focused CTAs, active sidebar tabs, and dark-section highlights, always paired with `on-accent` (`#0E1A2B`).
  - `surface` (`#F8F6F1`) & `surface-muted` (`#EFEBE0`): Ultra-light warm alabaster paper and sandstone tints harmonized with the gold axis for low-fatigue reading.
  - `warning-soft` (`#FDF5E2`) & `warning-ink` (`#7D5106`): Ochre tint/shade pair for pending tasks and warnings.
- **Wheel Axis 3 — Heritage Balinese Forest (`159°`, Analogous -60° Partner to Navy):**
  - `secondary` (`#15523D`), `success` (`#126B4B`), `success-soft` (`#E8F5EF`), `success-ink` (`#0E4633`): Academic eyebrows, italic serif highlights, progress bars, and verified/completed states.
- **Wheel Axis 4 — Heritage Garnet (`346°`, Direct 180° Complement of `159°`):**
  - `danger` (`#9E233F`), `danger-soft` (`#FCEEF1`), `danger-ink` (`#7B1830`): Restrained crimson-garnet reserved for critical alerts, destructive actions, and character/subject accents.

```yaml
colors:
  primary: "#0F213D"
  primary-hover: "#193561"
  on-primary: "#F7F6F2"
  secondary: "#15523D"
  on-secondary: "#FFFFFF"
  accent: "#E09F1F"
  accent-hover: "#EEB949"
  on-accent: "#0E1A2B"
  accent-soft: "#F5CB6C"
  surface: "#F8F6F1"
  surface-card: "#FFFFFF"
  surface-muted: "#EFEBE0"
  surface-portal: "#F2F5FA"
  ink: "#0E1A2B"
  ink-muted: "#4A5A70"
  success: "#126B4B"
  success-soft: "#E8F5EF"
  success-ink: "#0E4633"
  warning-soft: "#FDF5E2"
  warning-ink: "#7D5106"
  info-soft: "#EBF2FA"
  info-ink: "#183B6B"
  danger: "#9E233F"
  danger-soft: "#FCEEF1"
  danger-ink: "#7B1830"
  on-semantic: "#FFFFFF"
```

## Typography

Three deliberate voices with sharp typographic hierarchy:

- **Libre Caslon Text** (`hero-display`, `h1`, `h2`, `h3`): Editorial serif headlines, oversized Swiss numerals (`A`, `04`, `40`, `15`), drop-cap Principal greeting, and formal *Rapor Perkembangan Murid* titles.
- **Inter** (`body-md`, `body-sm`, `button-label`): Clean Swiss humanist sans-serif for paragraphs, tables, LMS lesson prose, and form fields.
- **JetBrains Mono** (`label-eyebrow`, `mono-meta`): Numbered navigation links (`01. BERANDA`–`06. KONTAK`), uppercase metadata, dates, categories, and section indices.

```yaml
typography:
  hero-display:
    fontFamily: "'Libre Caslon Text', Georgia, serif"
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -0.025em
  h1:
    fontFamily: "'Libre Caslon Text', Georgia, serif"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.02em
  h2:
    fontFamily: "'Libre Caslon Text', Georgia, serif"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.01em
  h3:
    fontFamily: "'Libre Caslon Text', Georgia, serif"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0em
  body-md:
    fontFamily: "'Inter', system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: -0.01em
  body-sm:
    fontFamily: "'Inter', system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  label-eyebrow:
    fontFamily: "'JetBrains Mono', monospace"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.14em
  button-label:
    fontFamily: "'JetBrains Mono', monospace"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.1em
```

## Layout

Full-width sections divided by explicit `1px` horizontal hairlines (`rgba(15, 33, 61, 0.14)` on light surfaces; `rgba(247, 246, 242, 0.16)` on midnight navy), constrained inside a centered `1280px` (`max-w-7xl`) architectural grid. Bento blocks are separated by crisp 1px borders instead of floating shadow gaps.

Authenticated portals use a persistent `272px` Midnight Navy sidebar on desktop (`lg:`) with a crisp `64px` white top bar and `surface-portal` (`#F2F5FA`) canvas.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: 80px
  sidebar: 272px
```

## Elevation & Depth

Flat, architectural 2D discipline — depth comes from **1px hairline borders**, **L-shaped corner crosshairs**, and **high-contrast Midnight Navy vs. Warm Alabaster Paper tonal shifts** rather than drop shadows:

- **Level 0 (Canvas):** Warm Alabaster Paper (`#F8F6F1`) on public pages; Sapphire Paper (`#F2F5FA`) in portals.
- **Level 1 (Framed Panels):** Pure White (`#FFFFFF`) bounded by `1px solid rgba(15, 33, 61, 0.14)` with zero drop shadow.
- **Level 2 (Editorial Contrast):** Full-bleed Academic Midnight Navy (`#0F213D`) sections for the Digital Campus Launchpad and Footer.
- **Print Surface:** `@media print` strips `.no-print` chrome so `ProgressReportCard` prints as an official clean broadsheet document.

## Shapes

Architectural sharpness replaces generic bubbly SaaS rounding:

- Buttons, inputs, and action controls use `rounded.sm` (`2px`) for crisp precision.
- Structural cards and bento containers use `rounded.md` (`4px`) or `0px` hairline grid cells.
- Modal sheets and printable reports use `rounded.lg` (`8px`).
- Avatars and minimal status dots use `rounded.full` (`9999px`).

```yaml
rounded:
  sm: 2px
  md: 4px
  lg: 8px
  xl: 12px
  full: 9999px
```

## Motion & Micro-interaction

Snappy, disciplined transitions that feel tactile and architectural:

| Token | Duration | Easing | Usage |
| :--- | :--- | :--- | :--- |
| `fast` | `150ms` | `ease-out` | Nav hover shifts, button invert (`obsidian` ↔ `gold`), tab focus |
| `base` | `220ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Image hover saturation/zoom, editorial row arrow slide, sidebar drawer |
| `slow` | `350ms` | `ease-in-out` | LMS completion meters and 4-pillar character progress bars |
| `marquee` | `28s` | `linear infinite` | Character motto strip (`DISIPLIN · JUJUR · TERAMPIL · MANDIRI`), pauses on hover |

## Voice & Content Strategy

All user-facing copy remains authentic **Bahasa Indonesia** aligned with *Kurikulum Merdeka* and Catholic holistic education values:

- **Tone:** Dignified, warm, transparent, and scholarly.
- **Four Character Pillars:** Always presented in canonical order: **Disiplin · Jujur · Terampil · Mandiri**.
- **Numbered Editorial Indices:** Use crisp two-digit indices (`01`, `02`, `03`) for navigation, digital portals, and character pillars.

## Components

Core reusable layout and portal primitives live at:

- **Public Navigation & Footer** → `@src/client/components/PublicLayout.tsx` — `header-bar`, `button-primary`, `button-secondary`
- **Authenticated Portal Shell** → `@src/client/components/PortalShell.tsx` — `sidebar-nav`, `sidebar-item-active`, `portal-canvas`
- **Printable Kurikulum Merdeka Report** → `@src/client/components/ProgressReportCard.tsx` — `card-surface`, `badge-academic`, `badge-success`, `badge-warning`
- **Unified Role Login** → `@src/client/pages/LoginPage.tsx` — `button-primary`, `card-surface`, `banner-eyebrow-dark`

```yaml
components:
  header-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label-eyebrow}"
    height: 80px
    padding: "{spacing.md}"
  banner-eyebrow-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.accent-soft}"
    typography: "{typography.label-eyebrow}"
    padding: "{spacing.xs}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  button-accent-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  button-secondary:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  button-academic:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  card-surface:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  card-meta:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label-eyebrow}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  portal-canvas:
    backgroundColor: "{colors.surface-portal}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: "{spacing.lg}"
  sidebar-nav:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    width: "{spacing.sidebar}"
    padding: "{spacing.md}"
  sidebar-item-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  sidebar-item-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  badge-academic:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label-eyebrow}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  badge-success:
    backgroundColor: "{colors.success-soft}"
    textColor: "{colors.success-ink}"
    typography: "{typography.label-eyebrow}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  button-success:
    backgroundColor: "{colors.success}"
    textColor: "{colors.on-semantic}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  badge-warning:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning-ink}"
    typography: "{typography.label-eyebrow}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  badge-info:
    backgroundColor: "{colors.info-soft}"
    textColor: "{colors.info-ink}"
    typography: "{typography.label-eyebrow}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  badge-danger:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.danger-ink}"
    typography: "{typography.label-eyebrow}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-semantic}"
    typography: "{typography.button-label}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
```

## Do's and Don'ts

### Do
- **Do** use 1px hairlines (`border-hairline` / `border-hairline-dark`) and generous negative space to organize layouts instead of heavy drop shadows.
- **Do** pair `Libre Caslon Text` display headlines with `Inter` body prose and `JetBrains Mono` uppercase metadata/indices.
- **Do** run `npm.cmd run design:lint` and `npm.cmd run design:sync` after any token edits in `DESIGN.md`.
- **Do** keep high-contrast WCAG AA+ pairings (`#0E1A2B` on `#F8F6F1`/`#E09F1F`, `#F7F6F2` on `#0F213D`) and use semantic Tailwind tokens across both public pages and portals.

### Don't
- **Don't** use generic AI-slop patterns: neon gradients, floating decorative blobs, identical rounded-2xl icon-circle cards, or fake glassmorphism.
- **Don't** place white text on Tetralogi Gold (`#E09F1F`) — always pair gold with Deep Navy Ink (`#0E1A2B`).
- **Don't** hardcode raw Tailwind palette classes (`slate-*`, `blue-*`, `#0f172a`, `#1e3a8a`) in portal views — always use the synced Tetradic color wheel tokens.
- **Don't** flash uninitialized `0` KPI numbers on portal dashboards while initial API requests load.
