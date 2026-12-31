# NextGeneration Simulations — static site

A crisp, editorial, multi-page preview site for **NextGeneration Simulations**, an independent X-Plane 12 studio building high-fidelity freeware and payware aircraft, finished with translucent Apple-glass surfaces over the matte black / warm cream palette. The fleet starts with the freeware **NextGeneration 777-300ER**, the first flagship in active development, with the payware **Cirrus SF50 Vision Jet** announced as the next project. No downloads and no release dates are published.

Plain HTML, CSS and JavaScript. No framework, no build step, no package installs.

## Run locally

```powershell
node server.mjs
# open http://localhost:4173
```

The zero-dependency Node static server (`server.mjs`, Node 18+) serves the project root on port `4173`. Any static file server works; `npm start` and `npm run dev` are aliases for the same command.

## Hosting (GitHub Pages)

- **Live site:** https://next-generation-simulations.github.io/
- **Repository:** https://github.com/Next-Generation-simulations/next-generation-simulations.github.io (public organization Pages repository)
- Served straight from the `main` branch root with GitHub Pages and `.nojekyll` (no Jekyll processing, no GitHub Actions workflow needed). Every push to `main` redeploys automatically.
- All page and asset paths are relative, so the site works from the domain root, a sub-path, or a custom domain later.
- `server.mjs`, `package.json` and `README.md` are committed for local preview and documentation only; the site itself never requests them.
- To publish an update: commit the changed files to `main` and push (`git push origin main`). For a custom domain later, add it under Settings → Pages → Custom domain.

## Pages

| File | Page | Contents |
| --- | --- | --- |
| `index.html` | Home | Centred studio hero: `Independent X-Plane 12 Studio` status tag, two-line `NextGeneration Simulations` headline, studio-wide subtitle (freeware + payware, fleet starts with the 777-300ER, more to follow), `Explore Fleet` + `Roadmap` pill CTAs, a single wide glowing horizon arc rising from the hero's bottom edge, and a quiet strip of tags (`FREEWARE · PAYWARE · X-PLANE 12 · CUSTOM SYSTEMS · GROWING FLEET`) between the hero and the footer. |
| `fleet.html` | Fleet | Rounded frosted-glass showcase panel: typographic stage, tags, description, 2-column technical sheet, and three selector cards (`777-300ER · Freeware · In development`, `Cirrus SF50 · Payware · Next project`, `Upcoming Project 03 · Freeware · Placeholder`) that cross-fade the panel. `View details` opens the aircraft drawer. |
| `777-300er.html` | 777-300ER | Dedicated flagship page: status tags, description, technical sheet, `Ask about updates` (contact preview) and `See progress` links. |
| `roadmap.html` | Roadmap | Studio-wide roadmap: a glass now / next / later pipeline (777-300ER in development, Cirrus SF50 Vision Jet next project, Upcoming Project 03 reserved), the `777-300ER Progress.` block with five hairline progress rows (3D Modeling 55%, Cockpit & Systems 80%, Flight Dynamics 35%, Texturing & Sounds 14.3%, Testing 5%) and 2 px orange→coral bars, then a frosted future-projects panel with the SF50 (payware, not in development yet, no progress bar) and Slot 03 (reserved freeware placeholder). |
| `faq.html` | FAQ | Numbered hairline accordion `01`–`04` (release status, X-Plane 12 vs 11, freeware vs payware, following updates on Discord / X-Plane.org). One answer open at a time. |
| `contact.html` | Contact & Support | `05 — Contact`: a rounded panel explaining the browser-only contact preview with two pill triggers, the `777-300ER` support sheet (FAQ, roadmap, aircraft page, Discord community, X-Plane.org forum topic, privacy) and links to the FAQ / privacy policy. |
| `privacy.html` | Privacy Policy | `06 — Privacy`: six numbered legal sections (overview, what stays on your device, what is not collected, external requests, community links, changes) beside an “At a Glance” panel with `Clear saved preview messages` and `Open settings`. |

Every page shares the same floating pill header, footer, mobile menu, contact dialog, settings dialog, atmosphere layer and toast. The footer and contact page carry the two live community links — Discord (`https://discord.gg/ZW2yQsV9v`) and the X-Plane.org forum topic (`https://forums.x-plane.org/forums/topic/355685-nextgeneration-simualtions-b777-300er/`) — both opened in a new tab with `target="_blank" rel="noopener noreferrer"` and an `aria-label` noting the new tab. The current page is marked with `aria-current="page"` (full-cream nav link with the coral underline visible) in both the desktop nav and the mobile menu.

## Files

| Path | Purpose |
| --- | --- |
| `index.html`, `fleet.html`, `777-300er.html`, `roadmap.html`, `faq.html`, `contact.html`, `privacy.html` | Static pages. Pre-paint settings script, atmosphere layer, header, footer, mobile menu and dialogs are duplicated per page on purpose so the site still works without JavaScript. |
| `styles.css` | Semantic tokens for dark + light (`html[data-theme="light"]`), Apple-glass surface tokens (`--glass-*`), palette, layout, page atmosphere (`.atmos`), settings sheet, glass pill option, contact/privacy sections, motion states, responsive rules, reduced-motion (OS + `html[data-motion="reduce"]`) and print blocks. |
| `script.js` | Vanilla JS shared by all pages: fleet selector, aircraft drawer, contact preview, settings (theme, pill style, motion), toasts, FAQ accordion, roadmap tracker, mobile menu, scroll reveals and GSAP intro/parallax. Every feature checks for its elements first, so the same file runs safely on every page. |
| `NGsim.png` | Studio logo (1254×1254). Used in the floating header pill, footer, mobile menu, showcase stage tile and `og:image`. |
| `assets/fonts/` | Self-hosted Inter (400–700) and JetBrains Mono (400–700). |
| `assets/favicon.png`, `assets/apple-touch-icon.png` | Favicons derived from `NGsim.png`. |
| `server.mjs` | Minimal static server for local preview. |

## Design system

- **Background (dark, default):** matte black `#0A0A0A` with the warm page atmosphere above it. Surfaces — cards, panels, modals, controls — are frosted, translucent glass fills so that grid, dots and glow read through them.
- **Glass surfaces (Apple-glass, v12):** `backdrop-filter: blur(20px) saturate(160%)` (`--glass-blur`) on the floating navbar, cards, modals, buttons, tags, segmented controls and form fields, with subtle low-opacity tinted fills, hairline specular borders and restrained shadows that include a 1 px inner top highlight.
  - **Dark tokens:** `--glass-panel: rgba(28, 23, 19, 0.54)` (cards), `--glass-panel-strong: rgba(22, 18, 15, 0.68)` (drawer, contact sheet), `--glass-panel-hover: rgba(38, 31, 25, 0.6)`, `--glass-control: rgba(255, 255, 255, 0.055)` (secondary pills, icon/menu buttons, pill links, segmented troughs, check box), `--glass-warm: rgba(242, 116, 5, 0.1)` (warm pills), `--glass-stroke: rgba(255, 255, 255, 0.14)` with softer `0.09` and stronger `0.24` variants, `--glass-highlight: rgba(255, 255, 255, 0.18)`.
  - **Light tokens:** `--glass-panel: rgba(255, 251, 242, 0.56)` / `--glass-panel-strong: rgba(255, 251, 242, 0.72)` (frosted warm paper), `--glass-control: rgba(255, 255, 255, 0.46)`, subtle ink hairline `--glass-stroke: rgba(30, 24, 19, 0.1)` and a bright `--glass-highlight: rgba(255, 255, 255, 0.72)` inner top highlight.
  - **Applied to:** `.nav`, showcase panel and stage, selector thumbs and tiles, contact/support/legal cards, roadmap `.roadmap-pipeline`, `.tracker` and `.roadmap-future`, FAQ `.faq__list` (padded glass panels with no trailing divider on their last row), `.drawer__panel` and `.drawer__foot`, `.sheet__frame`, `.toast`, the `.mnav` overlay (28 px blur), `.btn--outline`, `.btn--warm`, `.icon-btn`, `.menu-btn`, `.pill-link`, `.tag`, `.seg` and form fields / check box.
  - **Fallback:** an `@supports not (backdrop-filter…)` block raises panel, control and header fills to near-opaque values so text keeps its contrast where blur is unavailable.
- **Text (dark):** cream `#F2E8C4`; secondary copy at 62% cream, micro labels at 40% cream.
- **Accents:** orange `#F27405` (primary pills, status dot, current kicker number, active thumb), coral `#F27B5C` (hover, warm outlines, underline, focus ring), terracotta `#9A5A3E` (low-opacity glows only).
- **Hairlines:** `rgba(242, 232, 196, 0.14)` for section/spec dividers, `0.075` for softer separators; glass borders use the `--glass-stroke*` tokens.
- **Shapes:** every button, pill link, nav action, tag and icon button is a full pill (`border-radius: 9999px`). Glass panels (showcase, contact/support/legal cards, roadmap pipeline/tracker/future blocks, FAQ, drawer, contact sheet) use 24 px radii on desktop and 20 px at ≤640 px; thumbs and the showcase stage use 20 px (18 px stage on phones), inputs 14 px, logo tiles 13 px. The drawer attaches with `24px 0 0 24px`; the mobile contact sheet with `24px 24px 0 0`.
- **Primary pills:** `Default Filled` keeps solid orange `#F27405` dark / `#E26500` light with a soft top light and soft shadow; `Glass` (below) swaps them to a frosted, warm-outlined pill. Secondary outline pills, warm pills, pill links, tags and icon buttons are always glass controls.
- **Navbar (floating pill):** a sticky, full-radius glass pill (`9999px`, 62 px tall, `--glass-blur`, fill `rgba(14, 12, 10, 0.42)` dark / `rgba(250, 244, 231, 0.46)` light, hairline glass border, inset top highlight) inset inside the container with 14 px of space above it. A three-column grid keeps `NGsim.png` + “NextGeneration Simulations” left, the uppercase text links (`Fleet`, `777-300ER`, `Roadmap`, `FAQ`, `Contact`, `Settings`) dead centre, and the single warm outline glass pill `Updates ↗` (opens the contact preview) right. The header itself is transparent and lets clicks pass through outside the pill; once the page scrolls under it (`.is-stuck`) the pill deepens to `rgba(14, 12, 10, 0.68)` / `rgba(250, 244, 232, 0.74)` and a light scrim fades to 55% behind it so the pill's blur still picks up the content scrolling underneath. On the home page the hero slides up underneath the pill and the warm horizon glow catches in its glass. At ≤1100 px the centre links collapse into the glass pill “Menu” button (plus a blurred glass overlay menu); at ≤560 px the `Updates` pill gives way to the menu button and the brand word shrinks slightly at ≤400 px so the wordmark and menu button never touch at 320 px.
- **Hero (home only):** centred single-column layout (`min-height: 100svh − strip`), sliding under the floating pill. From top to bottom: status tag with pulsing orange dot, two-line cream headline `NextGeneration / Simulations` (clamped 3rem–6.8rem, tight `-0.055em` tracking, masked line reveal), a centred subtitle capped at 44ch, and two centred full pills (`Explore Fleet` orange → `fleet.html`, `Roadmap` frosted glass → `roadmap.html`). Background: the sparse dot + grid texture (masked to dissolve outward from the centre) and one wide top-down radial glow, `#F27405` → `#F27B5C` → `#9A5A3E` fading to transparent, positioned so its centre sits on the navbar/headline. Light mode swaps to a softened warm glow.
- **Horizon arc (home only):** a single inline SVG (`.horizon`, `aria-hidden`, `viewBox 0 0 1440 300`, `preserveAspectRatio="none"` so the arc stretches to the hero's horizon block, height `clamp(170px, 30vh, 290px)`, `clamp(136px, 22vh, 210px)` on phones) anchored to the hero's bottom edge. One smooth elliptical arc rises from the bottom-left to the bottom-right corner; its apex sits at 76% of `--horizon-h` from the top of the block. Inside it a warm body gradient (`--hz-body-1…4`) fades to transparent toward the bottom of the hero, a blurred duplicate stroke (`feGaussianBlur 16`, width 10, opacity 0.62) creates the rim glow, and a crisp 1.6 px non-scaling rim stroke runs along the top with a symmetric `hzRim` gradient (transparent ends → orange → coral centre). No rings, no green, no separate halo blob. Colours come from `--hz-*` tokens with light-theme values. The hero's inner padding (`calc(var(--horizon-h) * 0.76 + clamp(26px, 3.6vh, 40px))`, with shorter desktop and ≤640 px variants) keeps the CTA pills clear of the apex at every tested size (≈50 px gap at 1440×900).
- **Tag strip (home only):** `.hero-strip` sits directly under the hero with a hairline top border and transparent background (so the fixed `.atmos` layer shows through), `min-height: 64px` (88 px on phones, where the tags wrap to two lines). Five mono uppercase tags — `FREEWARE`, `PAYWARE`, `X-PLANE 12`, `CUSTOM SYSTEMS`, `GROWING FLEET` — are separated by 3 px orange dots drawn with `li + li::before` (no glyph separators in the markup). No ratings, no partner logos.
- **Page atmosphere (all pages):** a fixed, non-interactive `.atmos` layer behind the content with a soft 96 px grid, a 24 px dot grid (both masked so they dissolve toward the edges) and two blurred warm glows — orange/coral top-right and an orange → coral → terracotta horizon along the bottom edge. The home hero is opaque and keeps its own stronger version above the layer; the tag strip and footer sit over or beside the layer on their own backgrounds. Glass panels above this layer let the grid, dots and glow show through their frosted fills.
- **Rules:** no plane icons/pictograms, no emojis, no concentric rings, no `///` index lists, no scanlines, no corner HUD brackets, no fake telemetry, no third-party imagery, no green or neon accents. The only image is `NGsim.png`; the inline SVG sprite holds three minimal UI glyphs (diagonal arrow, down arrow, close) and the horizon arc is a single decorative curve.

### Light theme, pill style and motion (Settings)

Settings live in `localStorage` under `ngs_settings` as `{ theme, pills, motion }` and are applied by a tiny inline head script before first paint, so there is no flash and the values survive navigation and reloads. `script.js` updates them live and keeps the dialog radios in sync. Opening Settings: header `Settings` text button, mobile menu `Settings` pill, or `Open settings` on the privacy page.

- **Theme — Dark (default) / Light.** Light swaps the tokens to warm paper equivalents of the same palette: background `#F4EDDC`, soft background `#EFE7D2`, frosted warm-paper glass panels (`rgba(255, 251, 242, 0.56)` / `0.72`), ink text `#1E1813`, hairlines at 15% ink, with orange `#E26500`, coral `#CF5329` and terracotta `#9A5A3E` kept as accents. The glass borders switch from white hairlines to `rgba(30, 24, 19, 0.1)` with a bright white inner top highlight. Glows are softened and the `theme-color` meta switches to `#f4eddc`. All colours are semantic custom properties, so both themes share one stylesheet.
- **Pill buttons — Default Filled / Glass.** Filled keeps primary pills (`.btn--orange`, `.pill-link--solid`) as solid orange pills with a soft top light and shadow. Glass turns them into frosted, warm-outlined pills using the shared `--glass-blur` (`blur(20px) saturate(160%)`), orange-tinted translucent fills (`rgba(242, 116, 5, 0.14)` dark / `rgba(226, 101, 0, 0.12)` light) and the warm coral border. Secondary outline/warm pills, pill links and tags are already glass and do not change with this setting.
- **Motion — Standard (default) / Reduced.** Standard follows the device's `prefers-reduced-motion`. Reduced sets `data-motion="reduce"` on `<html>`, which mirrors the OS reduced-motion rules (GSAP skipped, hero/reveals/bars final immediately, transitions ≈0 ms, instant dialog close and selector swaps). Switching live settles reveals, roadmap bars and counters; switching back to Standard keeps the page visible and the next navigation animates normally. Reset to defaults removes `ngs_settings`.
- **Type:** Inter for headlines and body (tight tracking, `-0.05em` on display type); JetBrains Mono only for small uppercase tags, kickers, table labels and indices.

## Motion (GSAP + ScrollTrigger via CDN)

Every page loads, deferred:

- `https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js`
- `https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js`

then `script.js`. What runs when motion is allowed:

- **Home:** slow hero fade (top glow → texture → status → headline lines → horizon arc rising from the bottom edge → subtitle → CTAs → tag strip, about 2.4 s) and restrained scrubbed parallax (the top glow drifts down 16%, the arc eases down by up to 6vh). The intro timeline is only built on pages that actually contain `.hero`.
- **All pages:** calm staggered reveals for `.reveal` blocks (`top 88%`, `once: true`).
- **Roadmap:** in the 777-300ER tracker, 2 px bars grow from 0% to their target and the percentage counters count up when the tracker reaches `top 80%` (on the dedicated page the tracker is already near the top, so it plays as the page opens). The SF50 and Slot 03 blocks have no bars, because neither is in development.
- **CSS micro-interactions:** nav underline, pill hover fills, selector-card fade (`opacity` + 10 px lift), accordion `grid-template-rows` collapse, drawer slide-over with bottom-sheet contact dialog.

Robust fallbacks:

- **CDN unavailable / offline:** `script.js` detects missing `gsap` or `ScrollTrigger`, never adds `html.gsap`, and falls back to `IntersectionObserver` + CSS transitions for reveals, `.is-filled` width transitions for bars, `requestAnimationFrame` counters, and the same selector/drawer/accordion logic.
- **`prefers-reduced-motion: reduce` (or Settings → Motion → Reduced):** GSAP is not activated; transitions/animations drop to ~0 ms; reveals, hero elements and bars are shown in their final state immediately; selector swaps and accordion toggles apply instantly. The in-page setting is mirrored by an `html[data-motion="reduce"]` CSS block, so it works even before `script.js` runs.
- **No JavaScript or blocked storage:** `html.js` is not added, every `.reveal` and all FAQ answers are visible, bars render at their inline `--value` widths, and links work because navigation is plain `<a href>`. A `<noscript>` style swaps the hidden mobile links for a compact inline nav inside the same floating pill (brand word hidden, menu button hidden, Settings triggers hidden, links and `Updates` pill inline) down to 320 px, so small screens stay navigable without JS. The contact preview, settings dialog and drawer require JS; the pre-paint script is wrapped in `try/catch`, so blocked `localStorage` silently falls back to the dark / filled / standard defaults.

## Overlays (fleet page + all pages)

All three use native `<dialog>` (`showModal()`), so focus is trapped natively and Escape cancels; `script.js` animates the exit, closes on backdrop click, restores focus to the opener, and locks body scroll while open.

- **Aircraft drawer** (`#aircraftDrawer`, `fleet.html` only): populated from the `FLEET` object in `script.js` for `777-300er` (Boeing 777-300ER, freeware flagship in active development), `slot-02` (Cirrus SF50 Vision Jet, the announced payware next project, not yet in development; keeps the `slot-02` key and `data-aircraft="slot-02"` hooks) and `slot-03` (reserved freeware placeholder). Only the flagship carries `page: '777-300er.html'`, which reveals an `Open the full aircraft page ↗` link; the SF50 and the placeholder do not show it. The footer CTA closes the drawer and opens the contact preview with the matching topic (`future-project` for the SF50 and the placeholder).
- **Contact preview** (`#contactDialog`, every page): opened by the header/mobile `Updates` pill (topic `777-300ER development updates`), the footer `Contact` pill (topic `General studio question`), the `Ask about updates` button on the 777-300ER page, the two pills on `contact.html` (topic `general`), and the drawer CTA.
- **Settings** (`#settingsDialog`, every page): opened by the header `Settings` text button, the mobile menu `Settings` pill, or `Open settings` on the privacy page. See “Light theme, pill style and motion” above for behaviour.
- **Clear saved preview data** (`[data-clear-preview]`, privacy page): removes both `ngs_contact` and `ngs_settings`, applies the default settings live and confirms with a toast.

### Contact form behaviour (browser-only preview)

- Fields: Name (max 80 chars), Email (format checked), Topic (select), Message (10–1200 chars, live counter), optional 777-300ER updates checkbox. Errors appear inline with `aria-invalid`, clear as you type, and focus moves to the first invalid field on submit.
- A valid submission is saved to `localStorage` under the key `ngs_contact` as an array of `{ name, email, topic, topicLabel, message, updates, savedAt }`.
- **Nothing is sent.** No mail server or mailing list exists. The form says so before submission, and the success view repeats that the message was saved in this browser only. If `localStorage` is blocked, the success view says nothing was stored.
- `Write another message` resets the form. Each valid submission is prepended to `ngs_contact` (up to 3 records are kept, oldest dropped). Reopening the dialog after a save starts from a clean form.

## Placeholders, disclaimers and content rules

- No download links, files, prices, release dates, reviews, testimonials, team profiles, hours or fake claims appear anywhere. Every `<dialog>`, combobox, checkbox and button works with the keyboard.
- Platform is **X-Plane 12 only**; no other simulator is mentioned.
- Studio name is always **NextGeneration Simulations** (plural; previously “NextGenerations Simulation” — normalised across pages, meta, script, styles, server and package). Aircraft: **NextGeneration 777-300ER** / **Boeing 777-300ER**, the freeware first flagship, in active development; home and FAQ copy make clear that more freeware and payware aircraft are planned.
- `slot-02` is the **Cirrus SF50 Vision Jet**: announced as the studio's payware next project, not yet in development. Only real-world basics are stated (Cirrus SF50 Vision Jet, single-engine personal jet, planned payware aircraft for X-Plane 12) plus the honest status; no features, price, timeframe, release date or download are given, and the 777-300ER remains the only aircraft in active development.
- `Upcoming Project 03` (freeware, `slot-03`) is the one remaining reserved placeholder, not an announced product; no type, features, price or timeframe is given.
- Discord and X-Plane.org are live external links, not placeholders: the footer pill-links on all seven pages and the two community rows on `contact.html` open the NextGeneration Simulations Discord server and the 777-300ER X-Plane.org forum topic in a new tab (`target="_blank" rel="noopener noreferrer"`). There are no `data-placeholder` links or placeholder toasts left; the contact form itself remains a browser-only preview with no support inbox.
- The Roadmap page is **studio-wide, not 777-only**: a pipeline strip lists `01` 777-300ER (in development now), `02` Cirrus SF50 Vision Jet (next project) and `03` Upcoming Project 03 (later, reserved), each linking to its block. The `777-300ER Progress.` block is the only one with progress figures; the SF50 block repeats the announced-next-project status with no bar, no features/price/timeframe, and the Slot 03 block stays an honest placeholder. `roadmap.html` is the only page using the `.roadmap-pipeline`, `.pipeline`, `.plan` and `.plan__fact` classes.
- Tracker figures (`55 / 80 / 35 / 14.3 / 5%` for 3D Modeling, Cockpit & Systems, Flight Dynamics, Texturing & Sounds and Testing) are indicative estimates and are labelled as such in the block aside, fineprint, specs note and drawer. Fleet and 777-300ER copy order the work areas by progress (cockpit & systems first, 3D modeling second, texturing & sounds and testing still early).
- Footer carries a dynamic copyright year plus the Laminar Research / Boeing trademark disclaimer.

## Editing notes

- **Page header/footer/nav:** duplicated in each of the seven HTML files. When adding a page, copy the pre-paint settings script, `<meta name="color-scheme">`, `.atmos` layer, header, footer, mobile menu, contact dialog, settings dialog and toast from an existing page, and set `aria-current="page"` on the matching nav link (desktop and mobile). Keep the `data-open-settings` button in the header and mobile menu and the `ngs_settings` logic in sync across all pages.
- **Fleet content:** the showcase defaults in `fleet.html` must match `FLEET['777-300er']` in `script.js`; the other two entries are JS-only and render on selection. The flagship page (`777-300er.html`) repeats the same specs statically.
- **Tracker rows:** each `.track` holds `data-target` on `.track__pct`, `aria-valuenow`/`aria-valuetext` on `.track__bar`, and the inline `--value` on `.track__fill` (`--i` staggers the CSS transition delay). Update all three together. Decimal targets (such as `14.3`) are supported: the counter animates and settles on one decimal place, while whole-number targets stay integers.
- **FAQ answers:** `.faq__answer` must stay padding-free (spacing lives on the inner `<p>`) so a closed `0fr` row collapses to 0 px.
- **Logo:** keep `NGsim.png` at the project root — header pill, footer, mobile menu, showcase tile, preload and `og:image` all point to it.
- **Fonts:** add or replace files in `assets/fonts/` and update the `@font-face` blocks at the top of `styles.css`. There are no runtime Google Fonts requests.
- **GSAP version:** bump the two CDN URLs together in all seven pages. The code needs GSAP 3.x with `ScrollTrigger`.
- **Testing storage:** in DevTools, `localStorage.getItem('ngs_contact')` shows the saved preview records and `localStorage.getItem('ngs_settings')` shows the saved `{ theme, pills, motion }`; `localStorage.removeItem('ngs_contact')` / `removeItem('ngs_settings')` (or the privacy page’s `Clear saved preview messages` button) clears them.
- **Colour and glass tokens:** edit the semantic custom properties at the top of `styles.css` (`:root` for dark, `html[data-theme="light"]` for light). Surfaces use the `--glass-*` tokens (`--glass-blur`, `--glass-panel`, `--glass-panel-strong`, `--glass-control`, `--glass-stroke`, `--glass-highlight`, `--glass-shadow`, `--glass-shadow-soft`); change `--glass-blur` once to retune every frosted surface. New UI should use those tokens rather than hard-coded palette values, so both themes, the no-backdrop-filter fallback and the glass-pill option keep working.

## Accessibility

Skip link, semantic landmarks, one `<h1>` per page, labelled controls, `aria-pressed` selector cards, `aria-live` on the showcase body and toast, `role="progressbar"` with `aria-valuetext` noting estimates, accordion `aria-expanded`/`aria-controls`, visible focus rings, Escape/backdrop closing with focus return, mobile menu `inert` + scroll lock + focus trap while open, `aria-current="page"` navigation state, `<meta name="color-scheme" content="dark light">`, native radio groups with `<fieldset>`/`<legend>` labels in Settings, reduced-motion support (OS preference and in-page setting), and a keyboard-accessible settings sheet that opens with focus on the checked theme radio. Decorative atmosphere layers are `aria-hidden="true"` and `pointer-events: none`.
