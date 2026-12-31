# DESIGN.md — Portfolio Design System

Authoritative visual and interaction specification for the portfolio site.
The visual language follows https://ramx.in: a clean light/dark system with a
narrow centred column, JetBrains Mono Nerd Font type, Phosphor icons, subtle raised cards,
and a few small interactive touches (tooltips, theme toggle with D shortcut,
boopable avatar, copy-email swap). Where this file and the source disagree,
inspect the source and update this file.

## 1. Principles

- One narrow, centred reading column. Content is the focus; chrome stays quiet.
- Native light and dark themes, both first-class. Light is the default when no
  preference is stored (`theme` in localStorage, else `light`).
- Motion is short (150–350 ms), eased, and turned off under
  `prefers-reduced-motion`.
- Every interactive item has an accessible name and a visible focus ring.
- No external font or icon CDNs at runtime: fonts come from `next/font`, icons
  are inline SVGs, images are local assets.

## 2. Palette

Tokens are declared as CSS variables in `src/app/globals.css` and exposed to
Tailwind via `@theme inline`. The `dark` class on `<html>` switches the set.

| Token | Light | Dark |
| --- | --- | --- |
| `background` | `#f9f9f9` | `#100f0f` |
| `foreground` | `#100f0f` | `#fafafa` |
| `card` | `#f9f9f9` | `#171717` |
| `primary` | `#171717` | `#d4d4d4` |
| `primary-foreground` | `#fafafa` | `#171717` |
| `muted` | `#f5f5f5` | `#262626` |
| `muted-foreground` | `#636363` | `#a1a1a1` |
| `accent` | `#f5f5f5` | `#404040` |
| `border` | `#e5e5e5` | `#ffffff1a` |
| `input` | `#e5e5e5` | `#ffffff26` |
| `ring` | `#a1a1a1` | `#737373` |
| `secondary` (text) | `#6e6e70` | `#909092` |
| `destructive` | `#df2225` | `#ff6568` |

`color-scheme` is set on `:root` (light) and `.dark` (dark), and the
`<meta name="theme-color">` value is updated by the theme toggle.

Secondary text utilities use the custom `text-secondary` class, which is
unlayered and therefore wins over Tailwind hover colour utilities. Nav, footer
and social text links intentionally show no colour change on hover, matching
ramx.in.

## 3. Typography

- Family: **JetBrains Mono Nerd Font** (self-hosted via `next/font/local` from
  `src/app/fonts/JetBrainsMonoNerdFont-{Regular,Italic,Bold,BoldItalic}.woff2`,
  Latin-subsetted; CSS variable `--font-jetbrains-mono-nerd`, fallbacks
  `ui-monospace`, `SFMono-Regular`, Menlo, Consolas, monospace), applied on
  `body`. Weights 400 and 700 (plus italics) are available.
- Body copy: `text-sm`; muted descriptions use `text-secondary` or
  `text-muted-foreground`.
- Home hero name: `text-lg` on phones, `sm:text-2xl`, bold.
- Section headings on home: `text-xl font-bold` (Projects) and
  `text-2xl font-bold` (Development, Personal).
- Subpage headings: `text-2xl font-bold tracking-tight`; group headings inside
  pages (`h2`): `text-2xl font-semibold`.

## 4. Spacing & Layout

- Container: `container mx-auto max-w-3xl px-4` (`src/components/container.tsx`).
  The root font size is 17 px (`html { font-size: 106.25% }`), so all rem-based
  type and spacing are about 6% larger than the ramx.in base (16 px).
- Top bar height: `h-14`, sticky, `bg-background/95 backdrop-blur` with
  `supports-backdrop-filter:bg-background/60`.
- Page top padding: `pt-8` on every page.
- Home: `space-y-10 pt-8 pb-16` (the extra bottom padding leaves a 64 px gap
  before the footer). Hero items use `gap-4` (`gap-3` for the avatar/name row
  on phones so the monospace name fits at 320 px).
- Subpages: header block `pb-8`, thin `bg-border` divider, then content; bottom
  padding `pb-12`.
- Footer: `border-t border-border bg-muted/30`, `py-12`, with a bottom-docked
  blurred gradient overlay (`h-[60px]`, fixed, `z-10`) that fades content into
  the page edge.

## 5. Shape

- Base radius token `--radius: 0.45rem`; `rounded-lg` for buttons, `rounded-xl`
  for cards and the avatar wrapper, `rounded-md` for tooltips and group icon
  boxes, `rounded-full` for the avatar image.
- Raised cards (`.raised-card`) use `--shadow-raised` and switch to
  `--shadow-raised-hover` on hover; no transform on hover.

## 6. Motion

- `.animate-in-up`: fade + rise (`fade-in-up`, 0.35 s ease-out, both), used with
  staggered inline `animationDelay`s on page content.
- `.animate-in-up-on-view`: same rise, driven by CSS scroll-driven animation
  (`animation-timeline: view(); animation-range: entry 0% entry 55%`). No
  JavaScript and no DOM class changes, so hydration stays clean; browsers without
  scroll timelines play the rise once on load instead.
- `.tooltip-in`: opacity 0 → 1 with scale 0.95 → 1, 150 ms ease.
- `.boop-active`: the avatar squash-and-stretch spring keyframes (`boop`,
  0.36 s linear, origin 50% 78%) started on click.
- `prefers-reduced-motion`: `scroll-behavior: auto`; all animation and
  transition durations collapse to 0.01 ms; `.animate-in-up-on-view` settles
  visible.

## 7. Components

### Top bar (`TopBar`)

Sticky header with skip link (`Skip to content` → `#main`). Left: nav links
Home, Builds, Resume. Active page link gets `aria-current="page"`. Right:
`ThemeToggle`. Links use `gap-5 text-xs` on phones and `gap-6 text-sm` from
`sm` (monospace is wider, so this keeps the nav and toggle on one line down to
320 px), `text-secondary transition-colors` with no hover colour change. Gains
`viewTransitionName: "site-header"` and `data-site-chrome`.

### Theme toggle (`ThemeToggle`)

32 px icon button, Phosphor moon/sun swapped with opacity/scale classes.
Click toggles `dark`/`light` on `<html>` (removing both, adding the chosen one),
writes `localStorage.theme`, `color-scheme`, and the `theme-color` meta.
Keyboard shortcut `D` toggles it from anywhere (ignored while typing in inputs).
Hover/focus shows the tooltip “Toggle mode (D)” below the button (16 px gap).
State is read with `useSyncExternalStore` on the `html` class attribute, so the
`aria-label` (“Switch to dark mode” / “Switch to light mode”) stays in sync.

### Tooltips (`TooltipBubble`)

Replica of the Radix tooltip look: rounded-md, `bg-foreground`, `px-3 py-1.5`,
`text-xs`, `text-background`, 16 px offset (`mb-4` / `mt-4`), rotated-square
arrow, `sr-only` `role="tooltip"` text, and `.tooltip-in` entrance. Used on
social links (side top) and the theme toggle (side bottom).

### Social links (`SocialLinks`)

Phosphor duotone brand icons: X, LinkedIn, GitHub, Email (`mailto:`), each in a
24 px box with an `sr-only` label and `title` attribute; external links open in
a new tab. Hover/focus shows the tooltip above. Icon colour stays
`text-secondary` on hover.

### Copy email (`CopyEmail`)

Inline button showing the email address (or “Email” on small screens) with copy
and check Phosphor icons. Click copies the address to the clipboard, swaps the
icon to check, and changes `aria-label` to “Copied” for about 2 s.

### Avatar (`BoopAvatar`)

96 px pixel-art portrait (`Assets/profile-pixel.svg`, built from the
`avatar_sharp_64.svg` Downloads reference: transparent background after
border-connected near-white cleanup, Scale2x-upscaled 4× to a 256×256 pixel
grid, paths grouped by fill colour, 1024×1024 intrinsic size, `crispEdges`).
Leaked skin-coloured pixels on top of the hair, the stray skin strip outside the
left neck outline, and stray skin/brown pixels on the shirt silhouette are
removed at the 64 px source grid before upscaling, so there is no outline or
border around the portrait. Displayed with
`object-cover`. Clicking triggers the boop animation.
`aria-label="Boop Dibyanshu's mascot"`.

### Project card (`ProjectCard`)

Home page card linking to the project's live demo (or first link). Structure:
1.5 padding, `rounded-xl bg-card raised-card`, 16:9 image band with a subtle
inset outline and `scale-[1.02]` image zoom on hover, project name, one-line
tagline (`text-secondary`), and a bottom-right arrow icon that fades and slides
in on hover.

### Link card (`LinkCard`)

Bordered card row (`rounded-xl border border-border bg-card px-3 py-2.5`) with
title, description, and an arrow that appears on hover with a slight diagonal
shift. Used for the Gear and Activity entries under Development and Personal.

### Now playing (`NowPlaying`)

Server-rendered initial Last.fm state passed into a client component that
re-polls `GET /api/now-playing` every 30 s (`cache: "no-store"`). Shows the
Spotify mark (`public/spotify.svg`), “Now playing” / “Last played” / “Last
played — …”, track · artist link to Last.fm; pulsing icon while a live scrobble
is playing. Falls back to “Listening is unavailable right now.” or “Nothing
scrobbled yet.” A skeleton (`NowPlayingSkeleton`) is shown while loading.

### Activity (`/activity`, `ActivityList`)

Header (title, subtitle, divider) followed by client-side filter buttons
(`all`/`books`/`movies`/`series` style; active filter `aria-pressed` uses
`text-foreground`), then grouped rows by type with Phosphor duotone icons in
`text-muted-foreground`, `text-2xl font-semibold` group headings, and list rows
separated by `border-border/40 py-3`. Data in `src/lib/reads.ts` and
`src/lib/watches.ts`.

### Gear (`/gear`)

Header with title, subtitle, and a config link with GitHub icon; divider;
`SetupCarousel` (prev/next buttons, counter `1 / 3`, click-to-zoom `<dialog>`
preview); grouped hardware/software lists with icon boxes (`size-9 rounded-md
border border-border bg-muted`), `h2 text-2xl font-semibold`, rows separated by
`border-border/40 py-3`, and external value links in `text-secondary
hover:underline` with a link icon. Data in `src/lib/gear.ts`.

### Footer (`Footer`)

`border-t border-border bg-muted/30`, two columns (Navigate, Connect) using
Phosphor duotone icons and `text-secondary` links with no hover colour change,
then a bottom row with copyright and “Last updated”. `Footer` is wrapped in
`data-site-chrome`.

### Icons (`icons.tsx`)

Phosphor Icons (MIT), inline SVG paths. Duotone set for brand marks (X,
LinkedIn, GitHub, Mail, Book, Film, TV, Spotify); regular set for UI icons
(arrow, copy, check, chevrons, monitor, terminal, link, sun, moon). Every icon
accepts `className` and defaults to `size-4` when no size class is supplied.

## 8. Pages & Routes

| Route | Title | Notes |
| --- | --- | --- |
| `/` | (default) | Top bar, hero (avatar, name, “Engineer · AI/ML”, copy email, intro, now playing, social links), Projects grid + “Show all builds” button, Development (Gear link card), Personal (Activity link card), footer. |
| `/builds` | Builds | Project list from `src/lib/projects.ts`. |
| `/activity` | Activity | Books, films, and series lists with filters if present; see `ActivityList`. |
| `/gear` | Gear | Setup carousel and hardware/software lists from `src/lib/gear.ts`. |
| `/reads`, `/watches` | — | Permanent redirects to `/activity` (`next.config.ts`). |

Old routes `/work`, `/projects`, `/reads`, `/watches` are not part of the nav.

## 9. Endpoints

- `POST /api/contact` (`src/app/api/contact/route.ts`) — JSON body
  `{ name, from, subject, message }` (plus optional `trap` honeypot). Validates
  content type (415), body size (413), JSON shape (400), required fields and
  limits (name ≤ 100, from ≤ 254 + email pattern, subject ≤ 200, message ≤ 5000),
  rate-limits 5 requests per 10 min per IP (429), returns 503 when SMTP is not
  configured, and sends via Nodemailer (`src/lib/mail.ts`) with the visitor as
  `Reply-To`, answering `{ ok: true }`. Failures answer `{ ok: false, error }`.
- `GET /api/now-playing` (`src/app/api/now-playing/route.ts`) — returns the
  Last.fm `NowPlaying` payload as JSON with `cache-control: no-store`.

## 10. Accessibility

- Skip link on every page; `<main id="main">` landmark.
- Icon-only controls have `aria-label`; nav marks the current page with
  `aria-current="page"`; decorative icons carry `aria-hidden` or empty alt.
- Focus rings use `:focus-visible` (`outline: 2px solid var(--ring)` plus Tailwind
  ring utilities on custom controls).
- Dialogs use native `<dialog>` so Escape closes them and focus returns to the
  trigger.
- Reduced motion is respected globally.
