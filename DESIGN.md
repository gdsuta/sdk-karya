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

High-contrast editorial neutrals paired with heritage Balinese forest green and restrained Tetralogi gold. Every component foreground/background pair is verified **WCAG AA+ (≥ 4.5:1)**.

- **Primary (`#0A0A0A`):** Obsidian Ink — core typography, sharp primary buttons, digital campus launchpad, portal sidebar, and architectural footer.
- **Secondary (`#1A3C2B`):** Heritage Forest — academic emphasis, active indicators, progress gauges, and institutional accents.
- **Accent (`#EAB308` / soft `#F4D35E` / hover `#CA8A04`):** Tetralogi Gold — focused interactive accents, always paired with Obsidian Ink (`#0A0A0A`) text on light/gold surfaces or used as highlight ink on Obsidian (`#0A0A0A`) surfaces.
- **Surfaces (`#F7F7F5`, `#FFFFFF`, `#EFECE6`, `#F3F3F0`):** Warm Paper foundation, Pure White editorial cards & printable reports, Warm Stone callout bands, and Alabaster Slate portal canvas.
- **Semantic Status (`#1A3C2B`, `#ECFDF5`, `#065F46`, `#FFFBEB`, `#92400E`, `#B91C1C`):** Crisp, accessible status indicators for attendance, quiz evaluations, and admissions verification.

```yaml
colors:
  primary: "#0A0A0A"
  on-primary: "#F7F7F5"
  secondary: "#1A3C2B"
  on-secondary: "#FFFFFF"
  accent: "#EAB308"
  accent-hover: "#F4D35E"
  on-accent: "#0A0A0A"
  accent-soft: "#F4D35E"
  surface: "#F7F7F5"
  surface-card: "#FFFFFF"
  surface-muted: "#EFECE6"
  surface-portal: "#F3F3F0"
  ink: "#0A0A0A"
  ink-muted: "#525252"
  success: "#047857"
  success-soft: "#ECFDF5"
  success-ink: "#065F46"
  warning-soft: "#FFFBEB"
  warning-ink: "#92400E"
  danger: "#B91C1C"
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

Full-width sections divided by explicit `1px` horizontal hairlines (`rgba(10, 10, 10, 0.14)` on light surfaces; `rgba(255, 255, 255, 0.14)` on obsidian), constrained inside a centered `1280px` (`max-w-7xl`) architectural grid. Bento blocks are separated by crisp 1px borders instead of floating shadow gaps.

Authenticated portals use a persistent `272px` Obsidian sidebar on desktop (`lg:`) with a crisp `64px` white top bar and `surface-portal` (`#F3F3F0`) canvas.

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

Flat, architectural 2D discipline — depth comes from **1px hairline borders**, **L-shaped corner crosshairs**, and **high-contrast Obsidian vs. Warm Paper tonal shifts** rather than drop shadows:

- **Level 0 (Canvas):** Warm Paper (`#F7F7F5`) on public pages; Alabaster Slate (`#F3F3F0`) in portals.
- **Level 1 (Framed Panels):** Pure White (`#FFFFFF`) bounded by `1px solid rgba(10, 10, 10, 0.14)` with zero drop shadow.
- **Level 2 (Editorial Contrast):** Full-bleed Obsidian (`#0A0A0A`) sections for the Digital Campus Launchpad and Footer.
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
- **Do** keep high-contrast WCAG AA+ pairings (`#0A0A0A` on `#F7F7F5`/`#EAB308`, `#F7F7F5` on `#0A0A0A`).

### Don't
- **Don't** use generic AI-slop patterns: neon gradients, floating decorative blobs, identical rounded-2xl icon-circle cards, or fake glassmorphism.
- **Don't** place white text on Tetralogi Gold (`#EAB308`) — always pair gold with Obsidian Ink (`#0A0A0A`).
- **Don't** flash uninitialized `0` KPI numbers on portal dashboards while initial API requests load.
