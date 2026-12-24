## 1.3.0 (2026-12-24)

- The company film, One phone, one day, is on the apps page: a wide cut and a tall one for phones.
- New VaultCap and PulseCap pictures and example films.
- Presentation PDFs no longer have a white line at the bottom.

## 1.2.0 — 2026-12-24

**One object per app.**

- Every app now has its own crafted object, on the home screen, app pages, stories and presentations.
- All example stories were rewritten to match the real screens. Invented before and after numbers are gone. New silent films with captions.
- New presentations for every app and for the company, made by `scripts/build-decks.mjs`. READMEs come from the same words (`scripts/sync-docs.mjs`).
- New screenshots everywhere, all with sample data.
- Investor papers rewritten. They described apps that no longer exist.

## 1.1.0 — 2026-10-14

**Themes, devices, honesty.**

- **Ten themes** — Capricorn, Capricorn Night, Aurora, Synthwave, Terminal, Truck Art, Mughal, Paper, Pixel 95, Brutal. Each one reskins wallpaper (new canvas painter per theme), glass, type, window chrome, widgets, dock, lock screen, boot log and UI sound timbre. Circular reveal on switch (View Transitions). Persisted; shareable via `?theme=`.
- **Appearance app** (desktop window + iOS sheet) with live-painted previews, Surprise me, Copy theme link. Theme row in Control Center; themes in Spotlight; right-click → Next Theme / Surprise Me; Apple menu → Appearance…
- **iPad mode** — new tablet surface for touch screens 600–1366px: wide widget board, roomy icon grid, 9-app dock + App Library, centred form sheets, banner below status bar.
- **Phone** — dock shows 4 favourites (was 17 squeezed into slivers); widgets/icons open an app sheet (details, screenshot, Launch); iOS-style banner notifications; Themes, Privacy and Library on the home grid.
- **Launch PWA** — the real Cap runs inside its desktop window (phone frame or full width) or a full sheet on touch devices.
- **Live catalog** — versions read at runtime from each Cap's VERSION.json.
- **Privacy Monitor** — measured requests by origin; clock widget, lock screen and certificate now show measured numbers.
- **Honesty** — removed "Living Mind / LMM" (SoulCap), "0 bytes sent", "0 servers", "network disabled" claims. LedgerCap prices, DeeFoodie sync and TravelCap lookups do use servers.
- **Desktop** — widget grid is natural-flow + scroll (fixed 10-app row math dropped; rows 11–15 were clipping under the dock); windows drag and resize with pointer events (touch works); themed screensaver uses the live wallpaper; tour shows off themes.
- **Perf** — painters render soft layers below 1× DPR, cap fps per theme, pause when hidden, adaptive governor; opaque skins skip backdrop blur.
- **QA** — `npm test` rewritten (stale version list replaced by registry/CSS/painter/privacy/honesty gates); new `qa:matrix` (10 themes × 7 devices × Chromium + WebKit) and `qa:flows` (drives windows, Launch PWA, sheets, lock screens).

## 1.0.3 — 2026-09-15

- Catalog truth: closed Caps — Soul 8.2.0 · Scent 2.1.1 · Mastery 51.9.2 · Vault 5.2.2 · Cook 3.5.1 · Pulse 6.43.1 · Steady 2.5.4 · Travel 1.0.2 · Ledger 3.57.2 (+ Prism/DeePony/Aura/Idea/Car sync).

## 1.0.1 — 2026-09-15

- C-15: TravelCap catalog version 1.0.1; SteadyCap catalog 2.5.2 (no TravelOS in source of truth).

## 1.0.0 — 2026-09-15

- **HUB Tier 1:** capricorn-lab is canonical (D-13). Catalog synced to finished Cap versions + §4.1 copy. DeeFoodie private beta (no install).
- Performance: CSS/poster lock first; three.js after idle on capable devices; Google Fonts removed (system UI + local JetBrains Mono).
- Dock widened for 15 Caps (320–2560).
- `npm run deploy:hub` → shamikhahmed.github.io. os-next archived (Future OS modules not ported).


# Changelog — Capricorn Lab

Experimental **Capricorn OS**. Sandbox only — see [PLOT_MASTER_PROMPT.md](./PLOT_MASTER_PROMPT.md) and [HANDOVER.md](./HANDOVER.md).

## 0.10.1 — 2026-07-10

- **Kill lock ambient drone** — removed `startLockAmbient` / `stopLockAmbient` (constant Web Audio hum on lock). Unlock click SFX kept. Docs synced.
- **Hub live** — Capricorn OS v0.10.1 deployed to [shamikhahmed.github.io](https://shamikhahmed.github.io/) (`762520d`). Backup branch `backup/pre-capricorn-os-live-2026-07-10-v0101` + local `shamikhahmed.github.io-backup-pre-os-live-2026-07-10-v0101`. Legacy product HTML kept.

## 0.10.0 — 2026-07-10

"Last 10%" feature batch — all review suggestions executed.

- **Real mono font** — JetBrains Mono (local woff2, 400/700) behind `--os-font-mono`; boot terminal, hero numbers, clocks, notification timestamps. Typographic contrast against Jakarta UI.
- **Live app demos** (`js/app-demos.js`) — windows stop being brochures: VaultCap balances count up, PulseCap recovery ring fills, **PrismCap is playable** (tap-the-lit-tile, speeds up with score).
- **Right-click context menu** — About, Applications, Change Wallpaper (cycles), Mission Control, Lock Screen.
- **Notification center** — click menubar clock → session toast history (max 20).
- **Wallpaper picker** — Control Center swatches: warm / cool / mono desktop palettes (persisted, `cap:wallpaper` event).
- **Mission Control** — F3 / ⌃↑ / context menu → blurred overview of open windows, click to focus.
- **Idle screensaver** — 75s idle → drifting clock + "0 bytes sent · press any key"; any input wakes.
- **Easter egg** — type `sovereignty` on the desktop → manifesto toast + System Preferences opens.
- **Guided tour** — `?tour=1` auto-pilots 30s: windows, Mission Control, Applications.
- **Sovereignty certificate** — button in System Preferences downloads a client-side canvas PNG ("0 bytes leaked", dated).
- **Time-aware greeting** — welcome toast varies by hour.
- **OG/social meta** — `assets/og.png` (1200×630) + og:/twitter: tags.
- **Lock** — hover over a mark now whispers (raycast hover-pick, cursor feedback); tap still clicks. Killed THREE.Clock deprecation warning (manual delta).
- `js/desktop-extras.js` — new module housing context menu / notify center / screensaver / Mission Control / tour / egg.

## 0.9.9 — 2026-07-10

Lock Three.js polish pass (LOCK_FABLE_PROMPT items) + one site-wide fix.

- **Depth sells now** — per-frame dynamic near/far normalization (front mark always full size/opacity, back always recedes). Old fixed constants (3.2/6.2) capped front at ~63% so the whole ring read flat and faint. Scale curve 0.52→1.30×, opacity 0.30→1.0.
- **Light-theme contrast** — marks rasterized at 512px with a baked soft grounding shadow (theme-aware strength) + a second pass that thickens hairline strokes. No plates, no borders.
- **Tap-to-whisper fixed (WebGL path)** — tap gate compared `spinVel < 0.003`, but auto-spin cruise keeps it ~0.24, so taps never picked. Now gated on pointer travel (<6px). Verified: tap mark → whisper.
- **Mobile ring fits** — aspect-aware `fitRoot` scale (clamped 0.42–0.7); marks no longer clip at 390px viewport edges.
- **`?three=0` fallback interactivity** — `initLockSphere` returns `null` when disabled/WebGL-missing; lock-screen falls back to CSS carousel *with* tilt + whisper (before, a successful import meant the fallback handlers never bound).
- **Reveal robustness** — canvas reveal moved out of the rAF tick (throttled/hidden tabs left the carousel invisible).
- **Site-wide: `.ios` hidden regression** — 0.9.7 dropped `:not([hidden])` from `.ios{display:flex !important}`, which beats the global `[hidden]` rule → iOS home painted behind the lock screen (status bar bleed: stuck `--:--`, battery) and behind desktop. Restored the guard with a load-bearing comment.

## 0.9.8 — 2026-07-10

Lock Three.js polish (local; hub not pushed):

- **U-menu ellipse** — top-down camera, Capricorn center, 10 Cap **marks** on `RX`/`RZ` ring; drag + auto spin; depth scale/opacity
- **No picture frame** — full-bleed transparent canvas; opacity 0 until first frame; no mid-screen white box
- **Layout bands** — time / stage / copy; company name no longer overlaps logo
- **Marks** — added `soulcap.svg` + `travelcap.svg`; borderless orbit (no app-icon plates)
- **Aspect fit** — mobile scales/lifts cluster clear of unlock
- **Wallpaper** — lock art rings off (less fake borders)
- **Fable prompt** — [LOCK_FABLE_PROMPT.md](./LOCK_FABLE_PROMPT.md) for next Claude Code pass
- Still open: stronger depth, light-theme mark contrast, reference-match polish

## 0.9.7 — 2026-07-10

Lock wow pass (iterated heavily; see 0.9.8 for current Three.js state):

- Removed remember-device; added Lock controls (menubar / iOS / Apple menu)
- Three.js experiment (`three` dep, `js/lock-sphere.js`, dynamic import)
- Unlock bloom, app whisper, sovereignty pulse, lock ambient, hero time
- Dropped over-lock chrome (glass shots, SVG lines, pitch/stats/founder, Face ID/PIN)
- Early Three.js attempts had white canvas box + flat icon pile — fixed toward ellipse in 0.9.8

## 0.9.6 — 2026-07-10

- **Clock widget sovereignty proof** — the desktop clock tile's empty lower space now carries a live "● 0 bytes sent today · 0 servers" line (green dot), echoing the lock screen. Both themes readable.
- **Full perfection audit (verified, no defects):** light + dark across sidebar / tasks / widgets / Applications window; lock screen both variants + full checklist + reduced-motion orbit; widget CTAs 0-clipped at 643 / 900 / 1080 / 1290 / 1920; ambient tint subtle in both modes; WIP apps show "GitHub ↗" + badge, live apps "Launch PWA ↗"; 0 failed requests, 0 console errors/warnings; scroll fallback uses styled thin gold scrollbar.

## 0.9.5 — 2026-07-10

- **Widget CTA clip fix (all sizes)** — no widget hides its CTA anymore:
  - **Short heights (≤900px):** `layoutWidgetHeights()` measures each row group's true natural height at `min-content` and sizes rows to `max(budget, natural)`; grid scrolls when total exceeds budget. Dropped the redundant `+8` medium-row bonus that forced needless scroll at tall heights (1290px now fits with no scroll).
  - **Narrow widths (≤900px, 1–2 col reflow):** JS now defers to CSS when the grid isn't 4-col; and cells are un-flexed (`display:block`) so `height:auto` tiles size to content instead of collapsing under `flex:1; min-height:0` and clipping.
- **HANDOVER sync** — corrected drift: iOS dock is 10 apps (not 5), 3 pages, Tasks = 17; added `lock-screen.js` to key files; refreshed QA checklist + Future.

## 0.9.4 — 2026-07-10

Lock + boot completion pass:

- **Quick boot** after lock — 5-line fast sequence (~0.9s); full boot only via `?boot=full`
- **Lock art** — star field + gold rings + spoke lines on parallax canvas
- **Why Capricorn** — `SYSTEM.pitch` paragraph on lock screen
- **iOS swipe physics** — drag panel up, rubber-band, velocity unlock, swipe rail
- **SEO fallback** — richer meta + `<noscript>` article for crawlers (still `noindex`)
- **Remember device** — session default; optional `localStorage` via checkbox

## 0.9.3 — 2026-07-10

Lock screen polish:

- **Parallax wallpaper** — canvas blobs on lock; desktop theme-aware, iOS purple palette; mouse/touch parallax
- **Constellation** — 10 app icons orbit logo pre-unlock
- **Unlock sound** — `sfx.unlock()` distinct from boot chime
- **Remember device** — checkbox → `localStorage` skip on return visits
- **Social proof** — “0 bytes sent today” pill with live dot

## 0.9.2 — 2026-07-10

**Lock screen** — first layer before OS (desktop + iOS):

- Big logo, Capricorn Systems copy, ecosystem stats, founder line
- Desktop: **Unlock device** → boot sequence → desktop
- iOS: clock + date, **Enter Capricorn OS**, tap / swipe-up / Enter
- After unlock: `body.os-live` stagger on widgets + dock; welcome toast
- Session skip via `sessionStorage` (same tab session); `?nolock=1` / `?lock=1` for QA

## 0.9.0 — 2026-07-10

Full polish pass from audit:

- **WIP honesty** — TravelCap + SoulCap badge everywhere; GitHub launch copy for WIP.
- **Tasks** — toggle done state (localStorage), visible scrollbar, taller row.
- **iOS** — 3 pages (Today / Tasks+Apps / Social); all 10 apps in dock; theme toggle.
- **Desktop** — menubar clock; resize without reload; windows above dock.
- **Control Center** — Escape close, Wi‑Fi lock toasts, notify stack shifts when open.
- **QA** — `aria-hidden` on inactive view; backup hub before git push.

## 0.8.10 — 2026-07-10

- **Tasks** — 7 social tasks (GitHub, X, Instagram, LinkedIn, YouTube, TikTok, Threads) + 10 app tasks; 3-col desktop grid; taller system row.
- **Control Center** — volume label + slider aligned on one row; footer note readable; panel scrolls if short viewport.
- **Apple menu** — anchored under Capricorn button; solid background; no sidebar bleed-through.

## 0.8.9 — 2026-07-10

- **Unified widget typography** — `--w-font-*` tokens; Tasks labels/details/tags match app widget body scale (no more tiny task rows).
- **iOS Today — all 10 apps** — `IOS_WIDGET_SNAPSHOTS` in `widgets.js`; clock spans full width; every Cap app gets a Today tile.
- **Control Center** — proper toggle SVG in menubar; Wi‑Fi/Bluetooth icons on tiles; Wi‑Fi locked on with funny toast if user tries off; Bluetooth toggles freely.

## 0.8.8 — 2026-07-10

- **TASKS single source** — `products.js` → `tasks.js` renders desktop + iOS; same 11 tasks everywhere.
- iOS Today page gets Tasks strip (tap → open PWA or swipe to social).
- Help + sidebar copy say Tasks.

## 0.8.7 — 2026-07-10

- **Tasks widget** — shorter system row (148px), 2-column dense grid, each row: label + live detail + app tag (more info, less height).

## 0.8.6 — 2026-07-10

- Richer widget copy — small tiles get meta rows + detail lines; medium tiles get context lines back (Zakat, IPO, grails, flight, DNA, etc.).
- Default app row min 162px to fit added content.

## 0.8.5 — 2026-07-10

Widget grid redesign.

- **Cleaner card layout** — hero stat + optional meta/bars + footer CTA; dropped cram lines and ring widget.
- **Reminders → Tasks** — wider system tile (58% width), taller row (184px), shorter labels, `task__*` styles.
- **Clock** — compact left column (42%).
- **Bigger tiles** — default app row 156px+, medium rows +8px; gap/pad/radius bumped.
- **Simpler layout engine** — fixed comfortable mins instead of over-compressed measure loop.

## 0.8.4 — 2026-07-10

Widget grid clipping fix.

- **`layoutWidgetHeights()` rewrite** — old math divided by 5 rows but app grid is 4 rows → row height too small, `overflow:hidden` clipped CTAs (DeePonyCap "Open stable", TravelCap "Open trip", AuraCap "Run DNA scan", etc.). Now measures natural height per grid row and sets `grid-template-rows` per row.
- **Scroll fallback** — if viewport too short, `.widget-grid--scroll` enables thin scrollbar instead of hiding content.
- **Density modes** — `data-widget-density` (`compact` / `cozy` / `comfortable`) tightens padding/fonts when row height is tight.
- Re-layout after mount animations (950ms) so post-count-up heights stay correct.

## 0.8.3 — 2026-07-10

Polish pass — real screenshots, mobile widget parity, no duplicate chrome.

### App windows (screenshots)
- **Real mobile PWA screenshots** from `assets/screenshots/` (8 live apps — copied from hub). Phone frame shows actual app UI, not faux placeholder chips.
- **TravelCap + SoulCap** marked `wip: true` in `products.js` — graceful "Screenshot coming soon" placeholder until PWAs ship.
- Device frame: dynamic island + `object-fit: cover` shot fill.

### Desktop UX
- **Menubar clock removed** — time only in clock widget + iOS status bar (no duplicate).
- **`?pitch=1`** opens Applications window on load (investor path).
- **Ambient accent tint** — wallpaper picks up focused app window accent (`cap:window-focus` → `.ambient-tint`).
- **Widget micro-motion** — count-up numbers + progress-bar fill on mount; gated by `prefers-reduced-motion`.
- **Hover overlap fix** — widget tiles lift with `z-index: 2` on hover; no clip/stack fights.
- **Ecosystem sidebar count** derives from `APPS.length` at runtime.

### Mobile (iOS)
- **"Today" widget row** on page 1 — clock + VaultCap / PulseCap / LedgerCap accent widgets before app grid (desktop story parity).
- Page labels: Today → Apps → (page 2) Connect.

### Dock
- **Arrow-key nav** across dock items (Left/Right).

### Docs
- `HANDOVER.md` — quick session handoff.
- `PLOT_MASTER_PROMPT.md` synced to current behaviour + checklists.

## 0.8.2 — 2026-07-10

Visual redesign pass.

### Widgets
- **Per-app theming** — every app widget is tinted by its own accent (`--w-accent`): radial glow, accent border, accent-coloured header + stat. Derives generically, so all 10 (and any future app) theme automatically.
- **Size-based content** — medium (wide) tiles now earn their space with a mini-stat meta row or labelled progress bars; small tiles stay lean (head → one stat → one line → CTA).
  - VaultCap: Cash / Markets / Gold breakdown.
  - LedgerCap: ENGRO / HBL / OGDC ticker with up/down colour.
  - SteadyCap: Habits / Meds / Mood meta.
  - DeePonyCap: G4 shelf progress bar.
  - TravelCap: Readiness + Packing bars.
  - AuraCap: Modules progress bar.
- **Accent hover** — tiles lift and cast an accent-coloured glow on hover.
- New shared renderers (`wHead`, `wCta`, `wMeta`, `wBar`) — less duplication.

### Dock
- **Hover label pops up ABOVE the hovered icon** (macOS style), replacing the mis-anchored floating hint that appeared off to the side. Per-icon `.dock-tip` bubble with arrow; keyboard-focus shows it too.
- **Cleaner floating pill** — removed `overflow-x:auto` (it was clipping the magnification lift), softened radius, deeper shadow.

### App windows
- **Fixed Applications window in dark mode** — header was a hardcoded light gradient → white-on-white text. Now uses theme tokens; readable in both themes.
- **Polished device mockup** ("the screenshot") — faux status bar (9:41 + signal), app name, hook, chip stack, home indicator, accent screen-glow. Reads as an intentional device screen, not a broken placeholder.
- Card hover uses theme surface token.

### Cleanup
- Removed dead code: `initMobile` (dock.js, no `#mobileGrid`), `renderSocialLink` (social.js, never called).

## 0.8.1 — 2026-07-09

Audit bug-fix pass.

- **Desktop toasts fixed** — duplicate `id="notifyStack"` (mobile + desktop) meant `getElementById` returned the hidden mobile stack, so every desktop toast was invisible (widget teases, welcome, social). Split into `#notifyStackDesktop` / `#notifyStackMobile`; `notify()` targets the visible view.
- **`?view=desktop` no longer blanks below 768px** — the width media query hid `.desktop` regardless of forced view. Scoped to `html:not([data-view="desktop"])`.
- **Boot scan derives all 10 apps** from `APPS` (was hardcoded 8).
- **Coming-soon socials give feedback** — `bindSocialClicks` used a wrong selector (`.is-soon`) and was never called; fixed selector, wired on desktop sidebar + iOS grid, added keyboard support.
- `vite.config` reads `PORT` env (default 4321) for preview tooling.

## 0.8.0 — 2026-07-09

- 10 apps, widget layout engine, device-preview in app windows, sidebar social, `?view=` override, PLOT_MASTER_PROMPT.md.
