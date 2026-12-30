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
- Pages: `/`, `/builds`, `/activity`, `/gear`. All statically prerendered.
  `/reads` and `/watches` permanently redirect to `/activity` in
  `next.config.ts`.
- Endpoints (same paths and contracts as before the redesign):
  - `POST /api/contact` — Nodemailer over SMTP, same validation, limits,
    honeypot, rate limit, and response shape.
  - `GET /api/now-playing` — cached Last.fm now-playing JSON with
    `cache-control: no-store`.
- Content sources: `PROFILE.md` and `src/lib/*` (`site`, `projects`, `gear`,
  `reads`, `watches`, `lastfm`, `mail`).
- Assets: `Assets/profile-pixel.svg` (vector pixel-art avatar, transparent
  background), `Assets/Projects/*.webp`, `Assets/Screenshots/*.webp`,
  `public/resume.pdf`, `public/spotify.svg`.
- Environment: `.env` (git-ignored) holds `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`,
  `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO`, `LASTFM_API_KEY`, `LASTFM_USER`.
  `.env.example` documents all names.
- README.md: intentionally absent (removed by the owner in commit `1fe47d5`).
  Setup and design live in `DESIGN.md`, `AGENT.md`, and this file.
- Checks: `npx tsc --noEmit` pass, `npm run lint` 0 errors (1 existing
  `<img>` warning in `boop-avatar.tsx`), `npm run build` pass.
- Git: local working tree has the redesign uncommitted; nothing pushed yet.

## 3. Completed Work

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
- The pixel-art portrait is a stylised pixel-art rendering based on the photo,
  not a pixel-for-pixel copy of it.
- ramx.in features that depend on its own content (blog search `Ctrl+K`,
  experience expanders, cat variant picker) are not part of this site.
- `POST /api/contact` requires the `SMTP_*` variables in the deployment
  environment; without them it returns 503.
- `GET /api/now-playing` / the home listening row require `LASTFM_API_KEY` and
  `LASTFM_USER`; without them the row shows "Listening is unavailable right
  now."

## 5. Next Tasks

1. Review the full diff (`git status`, `git diff`) and commit the redesign.
2. Push to the remote once the owner confirms.
3. Optional: replace the pixel-art portrait with a closer redraw if desired.
4. Optional: configure Vercel environment variables for SMTP and Last.fm.
