# Safaro — Frontend Work Log

**Date:** 2 Dec 2026
**Scope:** Static frontend only (Vite + React). No backend, no database, no external services.
**Git:** Nothing was committed or pushed. Every change is left uncommitted in the working tree for you to review and push.

---

## 1. What the website is meant to be (from `Final Report.pdf`)

Safaro is an **Indian travel marketplace** with two sides:

- **Travellers** browse curated packages from verified agencies, **or** post a custom trip request and let several agencies bid on it, then compare the proposals side by side.
- **Agencies** list packages with day-wise itineraries, bid on custom requests, and manage bookings from a dashboard.

The report's market numbers are used on the landing page: **1.4 B+** domestic trips a year, **40,000+** independent agencies, **~8%** of them with a digital booking platform.

### Decisions you made (asked before building)

| Question | Your answer |
|---|---|
| Positioning | **Report-first + keep group.** Lead with the marketplace and custom-trip bidding; keep group split-payment as a feature. |
| Login / signup behaviour | The user fills in the form and submits. A **"Done" popup** appears and a **demo name** shows in the navbar. Nothing is actually sent or saved. No database and no external tools. |
| Browse filters | **Add the report's filters**: destination, budget, duration, trip style, group type, difficulty. |
| ESLint config | **Leave it alone.** Only noted here (see section 7). |

---

## 2. Design direction: "Ticket & Poster"

> **Updated twice:** round 2 replaced the colours, buttons and theme switch (section 8); round 3 rebuilt the whole look around the official Safaro logo (**section 10**). The palette, fonts and logo listed below are no longer current.

**Pinterest research (in Chrome).** Searches used:
- `travel website ui design`
- `editorial travel magazine web design`
- `vintage train ticket boarding pass ui design`
- `ticket stub ui card design`
- `indian vintage travel poster color palette`

**What I took from it.** The ideas only, not any one site's look: editorial serif headlines, travel tickets and boarding passes as a UI shape, and the warm palette of old Indian travel posters.

The goal was a site that doesn't look like the usual card-grid travel template. Ideas used:

| Element | How it's used |
|---|---|
| **Palette** | Sindoor red `#C8402B`, saffron `#E9A23B`, peacock teal, ink `#1F1A2E` on warm paper `#F3ECDF`. Full dark theme as well. |
| **Type** | *Instrument Serif* for display, *Bricolage Grotesque* for body, *JetBrains Mono* for labels and ticket codes (Google Fonts). |
| **Ticket shapes** | Package cards are tickets with a notched, perforated fare stub (CSS mask). The booking card and the login/signup preview are **boarding passes**. |
| **Departure board** | A split-flap "Live requests" board on the landing page rotates through open trip requests. It respects *reduced motion*. |
| **Railway line** | "How it works" is drawn as 5 stations on a railway track. |
| **Stamps** | Rotating circular SVG text stamps ("Verified operator", "Request posted", "Welcome aboard"). |
| **Buttons** | Hard offset shadows that press down on click. |
| **Texture** | Subtle paper-grain background, perforated section edges, a giant outlined "Safaro" wordmark in the footer. |
| **Logo / favicon** | New mark: a sindoor circle with a saffron sun over an ink mountain. |

Photos are from **Unsplash** (free licence), loaded from `images.unsplash.com`. Every image URL was checked to load.

---

## 3. Pages (what each one does now)

| Route | Page | Notes |
|---|---|---|
| `/` | Landing | Hero search ticket, postcard collage, market facts, live departure board, how-it-works railway, featured trips, group split-pay preview, agency band, footer |
| `/browse` | Explore trips | Search + filters (destination, style, budget, duration, group type, difficulty) + 5 sort options. Reads `?q=` and `?style=` from the hero search. Empty state with reset. Mobile filter drawer. |
| `/trip/:id` | Trip detail | Hero, facts, day-wise itinerary, inclusions, verified agency, boarding-pass booking card with traveller stepper and live total, related trips |
| `/group-request` | Post a custom trip | Validated form with a live request-ticket preview; success screen. Prefills from `?destination=` |
| `/proposals/:id` | Compare proposals | At-a-glance table (incl. price vs. budget) + quote cards. Pick one, then a sticky bar continues to payment. |
| `/payment-tracker/:id` | Group split payment | Shows the agency you picked. Seats, progress, who's pending, "Pay my share" (demo), reminders (demo). |
| `/agency-dashboard` | Agency dashboard | Stats, trip-request leads, listings (tabs). Shows your agency name if you signed up as an agency. |
| `/login`, `/signup` | Auth (static demo) | See section 4 |
| anything else | 404 | Ticket-style "not on the board" page |

---

## 4. Login & Signup (static demo, as you asked)

- **Only these two pages.** No forgot-password, OTP, social login or anything else.
- **Validation (client-side only):**
  - Login: valid email and a password.
  - Signup: name of at least 2 characters, valid email, password of at least 8 characters.
- **Traveller / Agency switch.** `/signup?role=agency` (from "List your agency") preselects Agency.
- **On submit:**
  1. Nothing is sent anywhere.
  2. A **"Done!" popup** appears with a stamp, the signed-in name, the role, and the line *"Demo mode · nothing was sent or saved"*.
  3. The **navbar shows the name** with a "· demo" tag.
- **Which name shows:**
  - Signup: the name you typed.
  - Login: a demo name ("Aarav Singh" for travellers, "Highland Trail Expeditions" for agencies).
- **Continue** goes to the home page; for agencies it goes to the agency dashboard.
- **Sign out** is in the navbar.
- The demo user lives **only in memory** (React state). Nothing is written to localStorage, cookies or any server, so **refreshing the page signs you out**. That's intended for a static demo.
- The left side has a live **boarding pass** that fills in as you type.

---

## 5. Bugs fixed

1. **Broken images.** Several destination photos were dead links. All were replaced with verified Unsplash photos, and a `SmartImage` component shows a styled fallback if one ever fails.
2. **GitHub Pages deep links gave 404.** Opening e.g. `/safaro/browse` directly or refreshing on it broke. The build now also writes `404.html` (a copy of `index.html`), which GitHub Pages uses as the SPA fallback (`vite.config.js`).
3. **Router basename trailing slash.** `/safaro` without a trailing slash didn't match. The basename is now derived from Vite's `BASE_URL` without the trailing slash.
4. **No 404 page.**
   - Unknown URLs now hit a `*` route with a proper 404.
   - Router errors now show a page instead of React Router's raw error screen.
5. **Unknown trip id** (`/trip/xyz`) crashed or showed a blank page. It now shows "That trip isn't on the board".
6. **Payment math didn't match the chosen quote.** The tracker used a hard-coded share. It now uses the proposal you actually accepted (passed via router state): share × group size = total.
7. **Accepting a proposal didn't carry through.** The payment page always showed the first agency. It now shows the one you picked.
8. **"Pay my share" could be pressed again and again.** It now marks you as paid once, updates the progress and disables itself.
9. **Itineraries didn't match trip length.** Every package now has exactly as many itinerary days as its duration.
10. **Request form accepted anything.** It now has validation:
    - destination required;
    - start date not in the past;
    - end date on or after the start date;
    - 1–50 travellers;
    - budget of at least ₹1,000.
11. **`alert()` popups** were replaced with accessible toast messages.
12. **Theme flash on load / crash with blocked storage.** The theme is applied before first paint, and all storage access is wrapped safely.
13. **Buttons inside forms submitted the form by accident.** Buttons now default to `type="button"`.
14. **Badge ignored `className`.** Fixed.
15. **Dashboard showed the wrong numbers:**
    - the "Bookings" column showed reviews;
    - the stat tiles (12 listings, 7 leads) contradicted the tabs (2 listings, 4 leads).
    Both now come from the same data.
16. **Mobile menu stayed open after navigating.** It now closes on navigation and on Escape.
17. **Page kept its old scroll position** when changing pages. It now starts at the top (and restores position on Back).
18. **Avatar initials broke on names with extra spaces.** Fixed.
19. **Percent maths could divide by zero.** Guarded.
20. **Dead buttons** ("Book", "Send proposal", "Add package", "Edit", "Send reminder") did nothing. They now give a clear "Demo only" message.
21. **Sample trip dates were in the past** (Oct 2026) for a trip still collecting payments. They're moved to 2027 and kept in season for each place.
22. **Some trips had no "related trips".** Suggestions now fall back to the most-booked trips, so every trip shows three.
23. **React Router dev-console warning** silenced by opting in to its v7 behaviour (`future={{ v7_startTransition: true }}`, no visible change).

**Accessibility added along the way:**
- skip-to-content link;
- labelled form fields with error messages linked via `aria-describedby`;
- `aria-invalid` on bad fields;
- ARIA tabs on the dashboard;
- a dark-mode toggle with `role="switch"`;
- the popup traps focus, closes on Escape and locks page scroll;
- reduced-motion support.

---

## 6. Files

### New files
| File | Purpose |
|---|---|
| `src/components/auth/AuthParts.jsx` | Shared auth pieces: layout, live boarding pass, role switch, password field with show/hide, "Done" popup |
| `src/components/layout/Logo.jsx` / `.css` | New logo |
| `src/components/trip/DepartureBoard.jsx` / `.css` | Split-flap live requests board |
| `src/components/ui/Modal.jsx` / `.css` | Accessible popup |
| `src/components/ui/SmartImage.jsx` / `.css` | Lazy image with fallback |
| `src/components/ui/Stamp.jsx` / `.css` | Circular SVG text stamp |
| `src/context/ToastContext.jsx`, `src/context/Toast.css` | Toast messages (replaces `alert()`) |
| `src/pages/NotFoundPage.jsx` / `.css` | 404 page |
| `src/utils/format.js` | `formatINR`, `percent`, `initials`, `todayISO` |
| `WORKLOG.md` | This file |

### Changed files
- **Root:** `index.html` (title/meta, fonts, no-flash theme script), `vite.config.js` (`404.html` fallback plugin), `public/favicon.svg` (new logo).
- **App shell:** `src/main.jsx`, `src/App.jsx`, `src/router.jsx`, `src/index.css` (design tokens, light/dark, base styles, forms).
- **Contexts:** `src/context/AuthContext.jsx` (static demo sign-in), `src/context/ThemeContext.jsx`.
- **Data:** `src/data/mockData.js` (rewritten: 11 packages, 9 agencies, filters, requests, proposals, group).
- **Components:** `src/components/icons/index.jsx`, all of `src/components/ui/*`, `src/components/layout/*`, `src/components/trip/*`.
- **Pages:** every page in `src/pages/` and its CSS.

### Removed (cleanup)
| File / folder | Why |
|---|---|
| `src/components/ui/Card.jsx`, `src/components/ui/Card.css` | Unused after the redesign; nothing imports them. They're tracked in git, so they can be restored with `git checkout -- src/components/ui/Card.jsx src/components/ui/Card.css` if ever needed. |
| `dist/` | Stale build from June, gitignored. `npm run build` / `npm run deploy` recreate it. |

The build was re-run after removal: it passes, with the same 90 modules.

### Not touched (on purpose)
- `package.json`, `package-lock.json`: your own uncommitted `gh-pages` deploy changes are left exactly as they were. No new packages were added.
- `README.md`, `eslint.config.js`, `public/.nojekyll` (needed by GitHub Pages), `Final Report.pdf`.

---

## 7. Notes & known items

- **ESLint (left alone, as you chose).** `eslint.config.js` imports packages that aren't installed (`eslint` itself, `@eslint/js`, `globals`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`), so linting can't run. This doesn't affect `npm run dev`, `build` or `deploy`.
- **Static demo only.** Bookings, payments, proposals, reminders and sign-in are simulated in the browser. Nothing leaves the page.
- **`dist/` was removed** (it was a stale build). Run `npm run build` (or `npm run deploy`) to recreate it with these changes.
- **Testing done (2 Dec 2026):**
  - Production build passes (90 modules, `404.html` generated).
  - Every page was clicked through in a browser at desktop and 375px mobile width, in light and dark mode:
    - filters, sort, empty state;
    - request validation and success;
    - proposals → payment with the chosen agency and correct totals;
    - pay-share;
    - dashboard tabs;
    - login and signup "Done" popup with the name in the navbar, and sign-out;
    - 404s;
    - mobile menu and filter drawer.
  - No horizontal overflow on mobile.
  - No console errors or warnings.

### How to run
```
npm install
npm run dev        # local dev server
npm run build      # production build into dist/
npm run deploy     # build + publish to GitHub Pages (your gh-pages setup)
```

---

## 8. Round 2: new colours, theme switch and interactive effects (2 Dec 2026)

**What you asked for:**
- a nicer dark/light switch;
- a better colour combination and a nicer UI;
- a more interactive site.

You let me choose the specifics. Nothing outside this was changed.

**Pinterest research (in Chrome).** Searches used:
- `travel website color palette modern`
- `sunset color palette web design travel`
- `day night toggle switch ui`
- `interactive website micro interactions hover animation`
- `travel app ui design modern`
- `travel landing page ui design inspiration`

As before, I took the ideas only, not any one site's look.

### 8.1 New palette: "Teal & Sunset"
The old red, purple and beige palette is replaced by a deep sea-teal paired with a sunset orange and gold. In dark mode the background is a dark ocean instead of plain black.

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--paper` | `#F8F4ED` | `#0A1A1D` | Page background |
| `--card` | `#FFFDF9` | `#11272B` | Cards |
| `--ink` | `#0F2A2E` | `#EAF2EF` | Text |
| `--deep` | `#0B2E33` | `#061316` | Footer and deep panels |
| `--coral` | `#E85A2E` | `#FF7A4D` | Main accent: buttons, highlights |
| `--coral-text` | `#BC4219` | `#FF8C62` | Small orange text (darker so it stays readable) |
| `--sun` | `#F4B13E` | `#F7BE55` | Second accent |
| `--teal` | `#0E5A5C` | `#52C7B8` | Active filters, selected cards, progress |

**Gradients:**
- *Sunset* (coral → orange → gold): the main button, the "For travel agencies" band and the payment progress bar.
- *Sea* (teal → deep teal): the departure board and the dark buttons.
- The highlighted word in each heading (e.g. *"Let agencies"*) is now gradient text.

**Token and colour updates:**
- Old token names were renamed: `--sindoor` → `--coral`, `--saffron` → `--sun`, `--peacock` → `--teal`, `--indigo` → `--dusk`.
- Hard-coded old colours in the CSS files were remapped to the new palette.
- The logo and favicon were recoloured: a sunset circle, gold sun and teal mountain.
- The browser theme colour was updated to match.

### 8.2 Theme switch: "sky scene"
- **Light:** a blue day sky with a golden sun and drifting clouds.
- **Switching to dark:**
  - the sky fades to night;
  - stars twinkle in;
  - the clouds sink away;
  - a moon slides over the sun as the knob bounces across.
- It's still a proper switch for keyboards and screen readers (`role="switch"`, `aria-checked`, label "Dark mode").
- On phones it stays in the header next to the menu button.

### 8.3 UI polish
- **Buttons:** pill-shaped.
  - The main button uses the sunset gradient.
  - On hover there is a light shine sweep and a small lift, and the arrow nudges forward. Buttons press in when clicked.
- **Filter chips:** teal when active; they lift slightly on hover.
- **Logo:** tilts on hover and its sun "rises".
- **Landing hero:** a glowing sunset sun sits behind the postcards.
- **Agency band:** now a sunset gradient panel.
- **Dashboard:** stat tiles lift with a teal border and their icon turns; listings lift on hover.
- **Proposal cards:** the chosen quote gets a teal border and ring.

### 8.4 Interactive effects

| Effect | Where | How it works |
|---|---|---|
| **Scroll reveal** | Headings, cards and sections on every page. Cards in grids come in one after another. | Elements marked `data-reveal` (or `left`, `right`, `zoom`) fade and slide in the first time they scroll into view (`useScrollReveal()`). |
| **Card tilt + shine** | Package tickets (up to 5°) and proposal cards (3°) | The card tilts toward the mouse and a soft shine follows the cursor (`useCardTilt()`). |
| **Counting numbers** | Landing market stats, group % and amount collected, payment tracker stats, dashboard stats, trip booking total | Numbers count up when they come into view and glide to the new value when it changes, e.g. adding travellers or paying a share (`CountUp`). Screen readers get the final number straight away. |
| **Hero parallax** | Landing hero postcards, stamp, bid chip and sun | Each layer moves by a different amount as the mouse moves, which gives depth (`useParallax()`). |

The progress bars on the landing page and payment tracker also fill in when they appear.

**Safety and accessibility:**
- If the device has "reduce motion" switched on, all of these effects are off and content shows immediately.
- Tilt and parallax only run with a mouse, not on touch screens.
- Content is only hidden for the reveal when the browser supports it, so nothing can get stuck invisible.

### 8.5 Bug found and fixed while testing
- **Problem:** choosing a quote on the proposals page made that card disappear.
- **Cause:** React rewrote the card's class list and removed the "revealed" marker the scroll effect had added.
- **Fix:** the reveal and tilt state now live in data attributes (`data-revealed`, `data-tilting`), which React never touches.

The same fix covers a payment-tracker seat switching from "pending" to "paid".

### 8.6 Files

**New**

| File | Purpose |
|---|---|
| `src/hooks/useInteractions.js` | `useScrollReveal()`, `useCardTilt()`, `useParallax()` |
| `src/components/ui/CountUp.jsx` / `.css` | Counting-number component (`CountUp`, `CountUpText`) |

**Changed**
- **Root:** `index.html` (theme colour, reveal setup before first paint), `public/favicon.svg`.
- **App shell:** `src/App.jsx` (turns on reveal and tilt), `src/index.css` (new palette, gradients, chips, reveal animations), `src/context/ThemeContext.jsx`.
- **Layout:** `ThemeToggle.jsx` / `.css` (rewritten), `Logo.jsx` / `.css`, `Footer.css`.
- **UI:** `Button.css` (rewritten), `Avatar.jsx` (new colours).
- **Trip:** `PackageCard`, `ProposalCard` and `PaymentTracker` (`.jsx` + `.css`), `DepartureBoard.css`.
- **Auth:** `src/components/auth/AuthParts.jsx`, `src/pages/AuthPages.css`.
- **Pages:**
  - `LandingPage`, `TripDetailPage`, `BrowsePage`, `ProposalComparisonPage`, `PaymentTrackerPage`, `AgencyDashboardPage`, `GroupRequestPage`, `NotFoundPage`;
  - CSS where needed.
- Old hard-coded colours were swapped for the new palette in the remaining CSS files.

No packages were added; `package.json` is unchanged in this round.

### 8.7 Testing (2 Dec 2026)
- **Build:** the production build passes with 93 modules.
- **Browser:** checked in light and dark mode:
  - the switch animation in both directions;
  - scroll reveals and count-ups down the whole landing page;
  - card tilt and shine;
  - choosing a quote, then paying a share (seat, % and totals update);
  - the trip booking total as travellers change;
  - dashboard tabs;
  - login, signup and the 404 page.
- **Mobile (375px):** no sideways scrolling on any page, and the mobile menu with the new switch works.
- **Console:** no errors.
- **Cleanup:** the temporary preview config (`.claude/`) and the test build (`dist/`) were deleted afterwards.
- **Git:** nothing was committed or pushed.

---

## 9. README update (2 Dec 2026)
- `README.md` was rewritten to be short.
- It now covers:
  - what Safaro is;
  - a note that this is a static demo;
  - the main features;
  - the tech;
  - how to run and deploy.
- It now links the live GitHub Pages site: https://adityakumar008.github.io/safaro/
  - The URL comes from the repo remote and the `/safaro/` base path in `vite.config.js`.
  - The link works once `npm run deploy` has been run.

---

## 10. Round 3: theme rebuilt around the Safaro logo (4 Dec 2026)

**What you asked for:**
- restyle the frontend to match the logo you shared (`Safaro_Logo.jpeg`, the one with the S-road, plane and infinity loop);
- add more interactive elements.

Nothing outside this was changed, and nothing was committed or pushed.

**Pinterest research (in Chrome).** Searches used:
- `sky blue navy teal travel website ui design`
- `airplane dotted flight path clouds hero section web design`

What I took from it (ideas only): airy sky gradients, cloud layers at the edges of sections, and a plane on a dotted curved route.

### 10.1 Logo on the site
- **Mark:** your actual logo is used (not a redrawing). `Safaro_Logo.jpeg` was cropped into:
  - `public/brand/safaro-mark.webp` (512px): the S-road, plane and loop on the logo's own sky-blue tile. It's used in the navbar, footer, login/signup and 404 pages.
  - `public/favicon.png` (64px) and `public/apple-touch-icon.png` (180px): the browser tab and phone home-screen icons. The old `public/favicon.svg` was deleted.
- **Wordmark:** "SAFARO" is drawn as live text in the logo's style: wide-spaced capitals, an **A without a crossbar** (drawn as a small Λ shape), and a teal **O**. Screen readers read it as "Safaro".
- **Tagline:** "Journeys. Connected. Limitless." appears:
  - under the logo in the footer;
  - in the footer's bottom strip;
  - as the hero's opening line;
  - in the page description.
- **Hover:** the logo tile tilts, zooms toward the plane and a light sweep crosses it.
- `Safaro_Logo.jpeg` itself was left untouched in the project folder.

### 10.2 New palette: "Sky & Ocean" (sampled from the logo)

| Token | Light | Dark ("night flight") | From the logo |
|---|---|---|---|
| `--sky` | `#C5F3FF` | `#A6EAFA` | Background |
| `--paper` | `#EBF9FE` | `#061226` | Page background (softened sky) |
| `--ink` | `#0C2753` | `#E8F5FF` | Navy of the plane, road and lettering |
| `--ocean` | `#14446D` | `#8CD4F5` | Mid-blue of the S-road (active / selected) |
| `--brand` | `#088189` | `#3ECFCF` | Teal of the loop and the O (main accent) |
| `--star` | `#E39B17` | `#F5BE4E` | Gold, kept only for rating stars and "pending" |

**Gradients:**
- `--grad-brand`: navy → mid-blue → teal, like the S running into the O. Used for the main buttons, progress bars, the road and the agency band.
- `--grad-sky`: the hero sky.

**Token renames:**
- `--coral` → `--brand`, `--teal` → `--ocean`, `--sun` → `--sky` (stars → `--star`).
- `--grad-sunset` → `--grad-brand`, `--grad-sea` → `--grad-deep`.
- Variant names to match: `Stamp tone="brand|ocean"`, `Badge variant="ocean"`, `.eyebrow--brand`.
- Old hard-coded sunset and orange colours were remapped.

**Contrast:**
- The teal used under white text (`#088189`) passes the AA contrast standard (4.65:1).
- Muted grey text is 4.75:1 on the page background, and about 4.4:1 on the darker section tint.

### 10.3 Type
- **Jost** (geometric, close to the logo lettering) for headings and the wordmark.
- **Manrope** for body text.
- Labels, eyebrows and form labels use spaced capitals like the tagline (`--font-label`).
- Only the departure board keeps a monospace font (`--font-code`, JetBrains Mono) for its split-flap look.
- The serif "Instrument Serif" and "Bricolage Grotesque" fonts are no longer loaded.
- Highlighted heading words are now navy → teal gradient text (not italic).

### 10.4 Look and layout changes
- **Landing hero:**
  - a sky-gradient background with **drifting clouds**;
  - a cloud bank melting into the page below;
  - a floating rounded search card.
  - The old sunset circle is gone.
- **Market facts:** a rounded white card that overlaps the hero, with gradient numbers.
- **How it works:** now the **winding road from the logo**: a navy-to-teal road with white lane markings. It's vertical on mobile.
- **Agency band:** the logo gradient (navy → teal), with headline words in sky blue.
- **Footer:**
  - navy "night" band with a soft **cloud-bank top edge**;
  - the logo with its tagline;
  - a giant "SAFARO" in the logo lettering.
- **Buttons:**
  - Primary uses the logo gradient; the accent button is sky blue with navy text.
  - Outline buttons turn teal on hover.
- **Cards and panels:**
  - The old hard "offset" shadows (ticket style) were replaced by soft navy shadows and rounder corners: booking pass, share card, request preview, popup.
  - Thin navy outlines on large panels were softened.
- **Theme switch:** recoloured to the logo's sky by day and navy by night.
- **Departure board:** sky-blue text and a teal "live" pulse instead of gold and orange.
- **Login/signup:** the poster's accent is now sky-to-teal.

### 10.5 New interactive elements

| Element | Where | What it does |
|---|---|---|
| **Flight progress** | Bottom edge of the navbar, every page | As you scroll, the logo's plane flies along a dotted route and leaves a navy → teal trail showing how far down the page you are. |
| **Flight loop** | Landing hero (over the postcards), agency band, login/signup poster | The logo's ∞ loop as a dotted flight route. The dots march along it and a plane flies round it. |
| **Tagline reveal** | Landing hero | "Journeys. Connected. Limitless." comes in one word at a time. |
| **Drifting clouds** | Landing hero | Clouds slowly drift and shift with the mouse (parallax), along with the loop and postcards. |
| **Road roll-out** | "How it works" | The road rolls out when it scrolls into view, its lane markings keep moving like you're driving, then the stops pop in one by one. Stops grow and fill teal on hover. |
| **Plane fly-by** | Theme switch | On hover, a tiny plane flies across the switch's sky. |
| **Nav route underline** | Navbar links | A navy → teal line grows under a link on hover and stays under the current page. |
| **Rippling wordmark** | Footer | Hover the giant "SAFARO" and its letters lift one after another. |
| **Gradient slide** | Main buttons | The navy → teal gradient slides along on hover. |

The effects from round 2 (scroll reveal, card tilt, counting numbers, hero parallax) are all still in place.

**Reduce motion:** with "reduce motion" switched on, the plane on the loop stays still, the marching and driving animations stop, and content shows immediately.

### 10.6 Small fix found while testing
- **Problem:** the "For travel agencies" label on the agency band showed in dark navy on the dark band, so it was almost invisible.
- **Cause:** the base stylesheet loads after the page styles and was overriding it.
- **Fix:** made that rule more specific.

### 10.7 Files

**New**

| File | Purpose |
|---|---|
| `public/brand/safaro-mark.webp` | Logo mark tile, cropped from `Safaro_Logo.jpeg` |
| `public/favicon.png`, `public/apple-touch-icon.png` | Browser and phone icons from the logo |
| `src/components/layout/FlightProgress.jsx` / `.css` | Scroll progress plane under the navbar |
| `src/components/ui/FlightLoop.jsx` / `.css` | ∞ flight route with a flying plane |

**Removed:** `public/favicon.svg` (the old sunset logo).

**Changed**
- **Root and app shell:**
  - `index.html`: fonts, favicon, theme colour and description.
  - `src/index.css`: new tokens, fonts, labels, accent text and the cloud-edge mask.
  - `src/context/ThemeContext.jsx`: browser theme colours.
- **Layout:**
  - `Logo.jsx` / `.css`: the real logo plus the wordmark.
  - `Navbar.jsx` / `.css`: flight progress and the route underline.
  - `Footer.jsx` / `.css`.
  - `ThemeToggle.jsx` / `.css`.
- **Icons:** `src/components/icons/index.jsx` (new `PlaneIcon`).
- **UI:** `Button.css`, `Badge.jsx` / `.css`, `Stamp.jsx` / `.css`, `Avatar.jsx` / `.css`, `Modal.css`, `SmartImage.css`, `src/context/Toast.css`.
- **Trip:** `DepartureBoard.css`, `PackageCard.css`, `ProposalCard.css`, `PaymentTracker.css`.
- **Auth:** `src/components/auth/AuthParts.jsx`, `src/pages/AuthPages.css`.
- **Pages:**
  - `LandingPage.jsx` / `.css` (largest change);
  - CSS colour and font updates in every other page;
  - variant renames in `AgencyDashboardPage.jsx`, `GroupRequestPage.jsx`, `PaymentTrackerPage.jsx`, `ProposalComparisonPage.jsx` and `TripDetailPage.jsx`;
  - the logo size in `NotFoundPage.jsx`.

No packages were added.

### 10.8 Testing (4 Dec 2026)
- **Build:** the production build passes with 97 modules.
- **Browser, desktop (1366px):** checked in light and dark mode:
  - logo and wordmark;
  - hero clouds, tagline, the flight loop with the moving plane;
  - flight progress under the navbar;
  - the road roll-out;
  - cards, the agency band and the footer cloud edge and wordmark;
  - browse, trip, proposals, payment tracker, dashboard, request, login and 404 pages.
- **Mobile (375px):** no sideways scrolling on any page, the mobile menu works, and the tagline fits on one line.
- **Login/signup:** the signup "Done" popup still works with test details. It's in-memory only; nothing is saved.
- **Console:** no errors or warnings.
- **Cleanup:** the temporary preview config (`.claude/`) and the test build (`dist/`) were deleted.
- **Git:** nothing was committed or pushed.
