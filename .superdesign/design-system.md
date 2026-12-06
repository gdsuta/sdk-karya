# SDK Karya Singaraja — Design System Context

## Product Context & JTBD
- **Institution**: SDK Karya Singaraja (*Yayasan Insan Mandiri Denpasar*, Buleleng, Bali)
- **Branding**: `SDK TETRALOGI` — *"Terdepan dalam Karakter, Termapan dalam Teknologi"*
- **Core Motto**: `Disiplin - Jujur - Terampil - Mandiri`
- **Language**: Bahasa Indonesia (Kurikulum Merdeka & Indonesian Catholic elementary school voice)
- **Users & Flows**:
  1. **Prospective Parents & Community** (`/` Beranda, `/profil`, `/fasilitas-sekolah`, `/berita-kegiatan`, `/ppdb`, `/kontak`): Discover school heritage, accreditation (`Akreditasi A`), facilities (`40 unit PC Lab Komputer`), latest events, and register online via PPDB.
  2. **Teachers & Staff** (`/portal/guru`): Manage classes, publish LMS modules/quizzes, grade student assignments, record daily attendance, author Kurikulum Merdeka + 4-pillar character Progress Reports, message parents, and publish school news/PPDB reviews.
  3. **Parents** (`/portal/orang-tua`): Switch between enrolled children, track live attendance, LMS progress, printable *Rapor Perkembangan*, and communicate with *Wali Kelas*.
  4. **Students** (`/portal/belajar`): Browse subjects, read formatted lessons, take auto-graded quizzes, submit assignments, and view personal progress reports.

## Brand Identity & Tokens (from `DESIGN.md`)
- **Primary Navy**: `#0f172a` (`bg-primary`, `text-ink`) — institutional authority, headers, footer, dark editorial bands
- **Secondary Royal Blue**: `#1e3a8a` (`text-secondary`, `bg-secondary`) — highlighted serif heading words, academic metrics, progress bars
- **Tetralogi Gold Accent**: `#facc15` (`bg-accent`, hover `#eab308`) with Deep Navy text (`#0f172a`) — primary CTAs, active indicators (WCAG AAA 12.5:1)
- **Warm Parchment Gold**: `#fae695` (`text-accent-soft`) — uppercase eyebrow text on dark navy
- **Surfaces**: `#fafcff` (`surface`), `#ffffff` (`surface-card`), `#e7e9ed` (`surface-muted`), `#f1f5f9` (`surface-portal`)
- **Typography**:
  - Display & Editorial Headings: `'Libre Caslon Text', Georgia, serif` (Hero 72px, H1 48px, H2 36px, H3 24px)
  - UI, Navigation, Data & Prose: `'Karla', system-ui, sans-serif` (16px body, 14px UI, 12px uppercase eyebrow tracking `0.16em`)
- **Shapes & Spacing**: `rounded-md` (8px) buttons/inputs, `rounded-lg` (12px) tiles/nav pills, `rounded-xl` (16px) editorial cards, `80px` section vertical rhythm, `272px` portal sidebar.
- **Motion**: Fast `150ms` hover/tabs, Base `220ms` card/drawer transitions, Slow `350ms` progress gauges, `26s` continuous motto marquee.

## Anti-Slop Design Principles
- Avoid generic SaaS templates (no neon purple/pink gradients, no bloated floating blobs, no identical boxed 3-column icon-circle cards everywhere, no repetitive rounded-2xl cookie-cutter blocks).
- Lean into **editorial architectural composition**: asymmetrical editorial grids, generous negative space, crisp 1px hairlines, refined typographic contrast between `Libre Caslon Text` display serifs and `Karla` tabular UI text, authentic photography of SDK Karya Singaraja (courtyard, Principal Putu Virma Andari Dewi, school life), and clear functional hierarchy.
- Preserve every real institutional fact, Bahasa Indonesia copy, and live Zyrosite photography URL from `src/client/data/schoolData.ts`.
