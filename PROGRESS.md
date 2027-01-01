# PROGRESS.md — Portfolio Development Status

## 1. Project Overview

Personal portfolio for Dibyanshu Moura. Design reference: `DESIGN.md`.
Development rules: `AGENT.md`. Personal and project facts: `PROFILE.md`.
This is a personal portfolio, not a resume converted into a website.

## 2. Current Status

- Overall status: DONE for the ramx.in visual parity pass; ready to commit.
- Framework: Next.js 16.4.6 (App Router, Cache Components, Partial
  Prefetching), React 19.3.0, TypeScript 5.
- Styling: Tailwind CSS v4 through `@tailwindcss/turbopack`; tokens in
  `src/app/globals.css`.
- Pages: `/`, `/projects`, `/activity`, `/gear`. All statically prerendered.
  `/reads` and `/watches` permanently redirect to `/activity` in
  `next.config.ts`.
- Endpoint:
  - `POST /api/contact` — Nodemailer over SMTP, same validation, limits,
    honeypot, rate limit, and response shape.
- Content sources: `PROFILE.md` and `src/lib/*` (`site`, `projects`, `gear`,
  `reads`, `watches`, `mail`).
- Assets: `Assets/profile-pixel.svg` (vector pixel-art avatar built from the
  Downloads `avatar_sharp_64.svg`, transparent background, 256×256 grid),
  `Assets/Projects/*.webp`, `Assets/Screenshots/*.webp`, `public/resume.pdf`,
  self-hosted subsetted JetBrains Mono Nerd Font woff2 files in `src/app/fonts/`.
- Environment: `.env` (git-ignored) holds `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`,
  `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO`. `.env.example` documents all names.
- README.md: intentionally absent (removed by the owner in commit `1fe47d5`).
  Setup and design live in `DESIGN.md`, `AGENT.md`, and this file.
- Checks: `npx tsc --noEmit` pass, `npm run lint` pass (0 errors, 0
  warnings), `npm run build` pass. Browser check (headless Chromium, light +
  dark, 1280 px and 320/360/375/390 px): JetBrains Mono Nerd Font loaded,
  no horizontal overflow, no console errors on `/`, `/builds`, `/activity`,
  `/gear`.
- Git: working tree has uncommitted avatar, nav, and cleanup changes on top of
  the committed redesign.

## 3. Completed Work

### DONE — 2027-01-01 — Fix mobile theme tooltip overflow

- **Theme toggle tooltip:** right-aligned the tooltip to the button (`align="end"`)
  so it no longer extends past the right viewport edge on narrow screens.
- **Touch devices:** hid `.tooltip-layer` tooltips on `(hover: none)` and
  `(pointer: coarse)` devices so tapping the theme toggle does not leave a
  hover-style tooltip on screen.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium
  mobile tap check with no horizontal overflow.

### DONE — 2027-01-01 — Adjust profile row alignment and avatar gap

- **Home profile row:** indented the avatar/name row with `pl-3 sm:pl-8` and
  increased the avatar-to-name gap from `gap-3 sm:gap-4` to `gap-4 sm:gap-8`,
  then trimmed 2 px to `gap-[16px] sm:gap-[34px]`; the left indent was trimmed
  further to `pl-0 sm:pl-[12px]`; avatar raised to `size-18`.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium
  desktop/mobile overflow check.

### DONE — 2027-01-01 — Increase home hero vertical spacing

- **Home hero:** changed the vertical gap between the name row, intro
  paragraph, and social glyphs from `gap-4` to `gap-6`.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium
  desktop/mobile checks.

### DONE — 2027-01-01 — Enlarge UI glyphs and shrink profile avatar

- **Glyphs:** increased inline icon sizes from `size-4` to `size-5` across
  cards, activity rows, gear rows, theme toggle, copy-email, and carousel
  controls; social/footer brand marks moved from `size-5` to `size-6`
  (social box from `size-6` to `size-7`); all icon defaults now `size-5`.
- **Profile avatar:** decreased `BoopAvatar` from `size-24` to `size-20`,
  then `size-16` (72 px), `size-14` (63 px), then raised back to `size-16`.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium
  desktop/mobile checks.

### DONE — 2027-01-01 — Slightly widen the content column

- **Layout:** increased the shared `Container` from `max-w-2xl` (42 rem) to
  `max-w-[45rem]` while keeping the 18 px root font size unchanged.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium
  desktop/mobile checks.

### DONE — 2027-01-01 — Keep home intro on one line

- **Home hero:** removed the `max-w-xl` cap from the intro paragraph so the
  full sentence fits on one line at desktop widths; it still wraps on narrow
  phones.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium
  desktop/mobile line-count check.

### DONE — 2027-01-01 — Enlarge navbar text and height

- **Top bar:** height changed from `h-14` to `h-16`; nav links increased from
  `text-xs sm:text-sm` to `text-sm sm:text-base`.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium
  desktop/mobile checks with no overflow or console errors.

### DONE — 2027-01-01 — Update home intro copy

- **Home intro:** changed `site.intro` to “Love building things, exploring
  ideas & figuring out how stuff works.”
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, live home page check.

### DONE — 2027-01-01 — Narrow the content column

- **Layout:** reduced the shared `Container` from `max-w-4xl` to `max-w-3xl`,
  then further to `max-w-2xl`, while keeping the 18 px root font size
  unchanged.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium
  desktop/mobile checks with no overflow or console errors.

### DONE — 2026-12-31 — Rename Builds to Projects

- **Rename:** route `/builds` is now `/projects` (`src/app/projects/page.tsx`).
  Nav label, footer link, page title and heading, metadata description, and the
  home button (“Show all projects”) now say “Projects”.
- **Verified:** live dev server: `/projects` returns 200 with title
  “Projects - Dibyanshu Moura”, `/builds` returns 404.

### DONE — 2026-12-31 — Home sections load-animate, hero stays static

- **Home motion:** replaced the scroll-driven reveals below the hero with the
  same staggered `.animate-in-up` load animation used on `/builds`, `/gear`,
  and `/activity` (Projects heading → grid → button → Development → Gear card
  → Personal → Activity card, 0–300 ms delays). The hero (avatar, name, role,
  copy email, intro, social links) remains static.
- **Cleanup:** removed the now-unused `.animate-in-up-on-view` CSS; updated
  `DESIGN.md` motion notes.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium home
  page check.

### DONE — 2026-12-31 — Add peripherals to Gear hardware

- **Hardware list:** added `keyboard + mouse` (Dell combo) and `headphones`
  (Boult Audio Anchor); `PROFILE.md` hardware facts updated to match.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium
  `/gear` check.

### DONE — 2026-12-31 — Remove terminal and compositor rows

- **Software list:** removed the `compositor` (Hyprland) and `terminal` (foot)
  rows since they come with Omarchy; `PROFILE.md` setup facts updated to match.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium
  `/gear` check.

### DONE — 2026-12-31 — Trim Gear software rows

- **Software list:** removed the separate `dual boot`, `language`
  (Python 3), and `omarchy` rows. OS is shown once as Omarchy Linux and
  Windows 11; the header still links to the Omarchy repository.
- **Docs:** removed the dual-boot wording from `PROFILE.md` setup facts.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium
  `/gear` check.

### DONE — 2026-12-31 — Point Gear to Omarchy and drop runtime row

- **Gear links:** replaced the old personal config repository everywhere with
  `https://github.com/omacom/omarchy`; the header link now reads “omarchy” and
  the software list has an “omarchy” row pointing to the repository.
- **Software list:** removed the `runtime` (Node.js) entry.
- **Docs:** updated the Gear metadata description, `DESIGN.md`, and
  `PROFILE.md` to match.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium
  `/gear` check.

### DONE — 2026-12-31 — Refresh Gear setup screenshots and software

- **Screenshots:** replaced `desktop-background.webp`, `desktop-launcher.webp`,
  and `desktop-workspace.webp` with the three new captures from
  `~/Pictures/Screenshots` (oldest first, latest second, remaining third) and
  updated the alt text to describe the Omarchy desktop, Omarchy menu, and
  LazyVim start screen.
- **Gear data:** OS is now Omarchy Linux and Windows 11 in a dual-boot setup
  (explicit “dual boot” row); browser lists Zen Browser and Helium Browser
  (Windows). Updated `PROFILE.md` setup facts to match.
- **Verified:** `next build`, `tsc --noEmit`, `eslint`, headless Chromium
  `/gear` screenshot/carousel check.

### DONE — 2026-12-31 — Update home intro

- **Home intro:** updated `site.intro` to “I like turning ideas into working
  software. Mostly building full-stack applications, experimenting with APIs,
  and exploring the world of AI and machine learning.”
- **Verified:** `tsc --noEmit`, `eslint`, `next build`, headless Chromium home
  page check.

### DONE — 2026-12-31 — Remove listening row and social email icon

- **Listening removed:** Last.fm API access now requires a paid Pro
  subscription, so the home-page listening row was removed along with its
  supporting files (`now-playing.tsx`, `lib/lastfm.ts`,
  `api/now-playing/route.ts`, `public/spotify.svg`), `.env.local`, and the
  Last.fm environment variables in `.env.example`. Home now shows intro →
  social links directly.
- **Social links:** removed the Email icon from the homepage social row; it
  now shows X, LinkedIn, and GitHub. The hero copy-email control and footer
  Connect email link remain.
- **Docs:** updated `DESIGN.md`, `AGENT.md`, and this file to reflect the
  single `POST /api/contact` route handler.
- **Verified:** `tsc --noEmit`, `eslint`, `next build`, headless Chromium home
  page check.

### DONE — 2026-12-31 — Simplified nav and wider mobile gap

- **Top bar:** removed Activity and Gear links from the main nav; both remain
  reachable from the home page cards. Nav is now Home, Builds, Resume.
- **Mobile spacing:** increased phone nav link gap from `gap-2` to `gap-5`
  (desktop stays `sm:gap-6`), verified no overflow at 320–390 px.
- **Verified:** `tsc --noEmit`, `eslint`, `next build`, headless Chromium check.

### DONE — 2026-12-31 — Dark-theme avatar edge + Builds footer gap

- **Avatar:** removed the white silhouette rim. Cleaned the SVG art itself at
  the 64 px source grid before upscaling: trimmed the skin-coloured blobs
  sitting on top of the hair (rows 0–1), the vertical skin strip leaking outside
  the black left-neck outline (x 21, rows 43–48), stray skin pixels leaking onto
  the shoulder/shirt edges, and replaced brown fringe pixels on the shirt
  outline with nearby shirt colours. No outline, border, or padding remains;
  viewBox is back to 256×256 (1024×1024 intrinsic). A copy is saved at
  `/home/dibyanshu/Downloads/profile-pixel.svg`.
- **Verified:** headless Chromium dark/light home: top hair silhouette and left
  neck outline are clean with no skin or brown leaks, and the avatar reads
  naturally without any added border.
- **Builds page:** added `pb-12` to the section, matching `/activity` and
  `/gear`, so stacked project cards no longer sit flush against the footer on
  small screens.
- **Verified:** headless Chromium light/dark home + `/builds` mobile; no border
  or rim added, 51 px padding above footer, no overflow or console errors.

### DONE — 2026-12-31 — JetBrains Mono Nerd Font + upgraded Downloads avatar

- **Font:** replaced Hanken Grotesk with JetBrains Mono Nerd Font across the
  whole site via `next/font/local` (`--font-jetbrains-mono-nerd`). Subsetted the
  installed Nerd Font TTFs to Latin/punctuation and converted to woff2
  (`src/app/fonts/`, ~40 KB each): Regular, Italic, Bold, Bold Italic. Updated
  `--font-sans` and `--font-mono` in `globals.css` and the root layout.
- **Avatar:** replaced `Assets/profile-pixel.svg` with an enhanced version of
  `/home/dibyanshu/Downloads/avatar_sharp_64.svg`: removed the white background
  (border-connected near-white flood fill; eye whites kept), applied Scale2x
  twice (64 → 128 → 256 grid) for cleaner diagonals, grouped pixels into paths
  by fill colour, and set 1024×1024 intrinsic size with `shape-rendering="crispEdges"`.
  File is ~95 KB (source 111 KB) and renders sharply at the 96 px avatar slot.
- **Responsive:** monospace widened the top nav and hero name, so nav links
  use `gap-2 text-xs` on phones (`sm:gap-6 sm:text-sm`) and the hero row uses
  `gap-3 sm:gap-4`; no horizontal overflow down to 320 px.
- **Checks:** `npx tsc --noEmit` pass, `npm run lint` pass, `npm run build`
  pass, headless Chromium verified all four pages plus light/dark and mobile
  viewports with no console errors.

### DONE — 2026-12-30 — Fix hydration mismatch in scroll reveal

- **Cause:** `RevealOnView` added the `in-view` class to React-managed elements
  before hydration, so React reported an attribute mismatch
  (`animate-in-up-on-view in-view`).
- **Fix:** removed the `RevealOnView` component and the `in-view` class. The
  reveal now uses CSS scroll-driven animation
  (`animation-timeline: view(); animation-range: entry 0% entry 55%`) on
  `.animate-in-up-on-view`. No JavaScript and no DOM class changes.
- **Verified:** console shows no errors or warnings on `/`, `/builds`,
  `/activity`, `/gear`. Elements in view are visible; elements below the fold
  fade in on scroll. `tsc`, ESLint and `next build` pass.

### DONE — 2026-12-30 — ramx.in visual parity pass

Reworked the site to look and behave like https://ramx.in, verified in a real
browser against the live site.

**Layout and type**
- Switched to Hanken Grotesk and the ramx.in token set (light/dark palettes).
- Container is `max-w-3xl px-4`; root font size is 17 px (rem-based type and
  spacing scale about 6% up); header `h-14` sticky translucent with blur;
  footer `py-12` with a bottom gradient overlay.
- Home: `space-y-10 pt-8 pb-16` (64 px gap before the footer). Hero shows the
  pixel avatar, name, "Engineer · AI/ML", copy-email, intro, now playing and
  social links. Sections: Projects (grid + "Show all builds"), Development
  (Gear link card), Personal (Activity link card).
- Subpages (`/builds`, `/activity`, `/gear`) share the header block + divider
  layout with `pt-8 pb-12`.

**Icons**
- Replaced the old glyph set with Phosphor Icons (MIT) inline SVGs: duotone
  brand marks and regular UI icons, same choices as ramx.in. Fixed the old
  oversized-SVG bug by giving every icon a default `size-4`.

**Interactions**
- Theme toggle: class swap (`dark`/`light`), `localStorage.theme`,
  `color-scheme`, theme-color meta, `D` keyboard shortcut, "Toggle mode (D)"
  tooltip below the button. No view-transition effect (ramx has none).
- Tooltips: Radix-style bubble (rounded-md, `bg-foreground`, 16 px offset,
  arrow, `sr-only` role="tooltip", 150 ms fade/zoom).
- Social links: Phosphor duotone brand icons, tooltips above, no hover colour
  change (matching ramx.in's unlayered `.text-secondary`).
- Copy email: icon swap to check and `aria-label="Copied"` for ~2 s.
- Boop avatar: squash-and-stretch spring keyframes on click.
- Project cards: shadow change plus image zoom and arrow reveal on hover.
- Setup carousel: prev/next, counter, click-to-zoom `<dialog>`.

**Content and routes**
- Activity page replaces the old `/reads` and `/watches` pages: filter buttons
  (All / Books / Movies / Series) and grouped rows. Old URLs redirect.
- Removed the old contact form UI, contribution graph, why-hire-me panel,
  keyboard nav, sound effects, and other unused components and assets.
- Removed the contact form's page section; the `POST /api/contact` endpoint is
  unchanged and still works for API clients.
- Oneko cat follower and the later cursor-follower experiment were both removed
  on request; no follower exists now.
- Profile picture is a pixel-art portrait made from the Downloads reference
  photo: `Assets/profile-pixel.svg`, a transparent-background vector SVG
  (192×192 pixel grid, lighter skin tone, crisp edges), shown at 96 px like
  ramx.in's avatar.

**Docs and cleanup**
- Rewrote `DESIGN.md` and this file to describe the current site.
- Updated `AGENT.md` (two route handlers), `PROFILE.md` (role "Engineer",
  Reclaim project section, contact links), `.env.example` (current endpoint
  behaviour), and the root layout metadata description.
- Removed obsolete unused exports from `src/lib/site.ts` and deleted the
  untracked `reference/` screenshots.
- Final checks: `tsc --noEmit`, ESLint (0 errors), `next build`; pages and API
  routes checked with a live dev server.

## 4. Known Limitations

- No automated test suite is configured.
- The avatar is a 64 px pixel-art source upscaled 4× with Scale2x, not a
  higher-detail redraw.
- ramx.in features that depend on its own content (blog search `Ctrl+K`,
  experience expanders, cat variant picker) are not part of this site.
- `POST /api/contact` requires the `SMTP_*` variables in the deployment
  environment; without them it returns 503.

## 5. Next Tasks

1. Review the full diff (`git status`, `git diff`) and commit the changes.
2. Push to the remote once the owner confirms.
3. Optional: configure Vercel environment variables for SMTP.
