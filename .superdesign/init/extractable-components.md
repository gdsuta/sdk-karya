# Extractable Components

## PublicNavBar
- Source: `src/client/components/PublicLayout.tsx`
- Category: layout
- Description: Sticky top navigation header with SDK Karya Singaraja crest, 6 public links, and Masuk Portal / Portal Saya button
- Extractable props: `activeItem` (string, default: `"beranda"`), `isLoggedIn` (boolean, default: `false`)
- Hardcoded: School name & foundation text, GraduationCap icon, nav link labels, deep navy styling

## PublicFooter
- Source: `src/client/components/PublicLayout.tsx`
- Category: layout
- Description: Three-column institutional footer with social links, clickable main navigation, contact info, and character motto bottom strip
- Extractable props: none
- Hardcoded: Contact details (`sdkatolikkarya@gmail.com`, `+62 813-3736-6202`, `Jl. Kamboja No. 3A, Buleleng, Bali`), social buttons, motto strip

## PortalSidebar
- Source: `src/client/components/PortalShell.tsx`
- Category: layout
- Description: Persistent 272px dark navy sidebar with user profile card, role-specific navigation tabs with badge counters, and bottom links
- Extractable props: `portalTitle` (string, default: `"Portal Guru & Staf"`), `activeTab` (string, default: `"dashboard"`), `badgeCount` (number, default: `0`)
- Hardcoded: Brand crest, sidebar surface styling, footer actions
