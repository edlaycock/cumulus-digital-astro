# Contact form: spam protection + ContactWithGlobe

Plan written 2026-11-10. Ed approved the recommended option for D1-D7 the same day. Phase 1 and Phase 2 were built together on branch `claude/exciting-mayer-ynz47f` (see Review at the bottom). Phase 0 and the production steps are Ed's.

## What we found (short version)

- The form **already has a honeypot** (`_gotcha`, `src/components/ContactForm.astro:48`, hidden by `.form-honeypot` in `src/styles/global.css:1662`). The phishing message got past it, so a honeypot alone is not enough. There is no captcha of any kind.
- The site is **static Astro 5 on Vercel** (no adapter, no `api/` folder, `vercel.json` holds redirects only). There is no server of ours in the path: the browser posts straight to Formspree (`https://formspree.io/f/mwlkajrw`, `src/consts.ts:29`).
- **Formspree verifies Turnstile itself.** Its docs say "Formspree supports Turnstile out of the box": paste the Turnstile secret key into the form's CAPTCHA settings and Formspree checks the `cf-turnstile-response` field on every submission. So no API route, Vercel function or Worker is needed. (Source: help.formspree.io, "Protecting your Forms with Cloudflare Turnstile". Not yet confirmed: whether Ed's Formspree plan includes this setting.)
- **The project has no Tailwind** (`src/lib/utils.ts:2` says so on purpose). All 13 components in `src/components/ui/` use plain CSS classes from `global.css`, relative imports (no `@/` alias) and `framer-motion`. The 21st.dev component is written in Tailwind + shadcn, so it has to be ported, not pasted.
- The site is a **light theme**: white canvas, brand navy `#005b90` (`--cyan`) as the single accent, teal `#5dc2d5` (`--cyan-lt`) for artwork only, Satoshi + Instrument Serif italic.
- No CSP or security headers anywhere, so Turnstile (`challenges.cloudflare.com`) is not blocked today.
- Baseline `npm run build` passes: 64 pages.

## Decisions Ed needs to make

- [x] **D1. Turnstile route.** Recommended: Formspree's built-in Turnstile check (no server code). Fallback only if Ed's Formspree plan lacks it: add `@astrojs/vercel`, one server route `src/pages/api/contact.ts` that calls Cloudflare `siteverify` then forwards to Formspree, with `TURNSTILE_SECRET_KEY` in Vercel env vars.
- [x] **D2. Styling route for the new component.** Recommended: port it to plain CSS in `global.css` like every other `ui/` component. Alternative: install Tailwind v4 + shadcn. That adds a second styling system and Tailwind's reset can disturb the existing 4,000-line stylesheet, for one section.
- [x] **D3. Globe on a white site.** The original is designed for a dark zinc background. Recommended: navy wireframe on the white canvas (teal graticule, navy land outline). Alternative: put the whole section on a dark navy panel.
- [x] **D4. Fields.** Recommended: Full Name, Company (new, optional), Email, Phone (optional), "What do you need?" dropdown, Message. The original component has no phone or service field; dropping them would lose data Ed gets today.
- [x] **D5. Third contact link.** The component has three links (Mail, Phone, Headphones/"support"). There is no support line. Recommended: Mail, Phone, and location/hours ("Surrey, Mon-Fri 9am-5:30pm") instead of a made-up support channel.
- [x] **D6. Confirm the email address.** Decided 2026-11-11: keep `info@cumulusdigital.co.uk` (what the live site uses). The TODO in `src/consts.ts` is removed; no `hello@` remains anywhere in the repo.
- [x] **D7. Does the new section replace the PageHero** ("Let's make your idea happen.") or sit under it? The component brings its own pill + title + description. Recommended: keep the PageHero, drop the component's duplicate title, so there is still one `h1`.

## Phase 0: stop the spam today (Ed, in dashboards, no code)

- [x] Cloudflare dashboard > Turnstile > Add widget. Hostnames: `cumulusdigital.co.uk`, `www.cumulusdigital.co.uk`, `localhost`, plus the Vercel preview domain if previews should work. Mode: Managed. Copy the **site key** (public) and **secret key** (private).
- [x] Formspree dashboard > form `mwlkajrw` > Settings > CAPTCHA > Adjust settings > Cloudflare Turnstile > paste the **secret key**. Do NOT switch this on until Phase 1 is live, or every real enquiry will be rejected for a missing token.
- [ ] While there: check what spam filtering (Formshield) level and domain restriction the plan offers, and turn on what is available.
- [x] Put the **site key** in Vercel as `PUBLIC_TURNSTILE_SITE_KEY` (Production). The code already reads it (`TURNSTILE_SITE_KEY` in `src/consts.ts`, empty by default so no widget shows until it is set). The secret key never goes in the repo or in Vercel (Formspree holds it).

Acceptance: both keys exist; secret is saved in Formspree; captcha enforcement still off.

## Phase 1: Turnstile on the existing form (small, ship first)

- [x] Add `TURNSTILE_SITE_KEY` to `src/consts.ts` and document `PUBLIC_TURNSTILE_SITE_KEY` in `.env.example`.
- [x] Turnstile lives in the new React section instead of `ContactForm.astro` (`src/components/ui/use-turnstile.ts`): the script `api.js?render=explicit` is loaded async/defer on `/contact/` only, and only when the key is set; the widget renders above the submit button and the token is sent as `cf-turnstile-response`.
- [x] Block submit with a clear message if the token is missing; call `turnstile.reset()` after a failed send; surface Formspree's error text when it rejects the captcha.
- [x] Keep the `_gotcha` honeypot and the existing mailto fallback.
- [x] Deploy, then Ed enables CAPTCHA enforcement in Formspree.
- [x] Privacy page (done in `ba0b78d`, `src/pages/privacy.astro`; left for when the key goes live, so the page never claims a check that is not running): add one line that the form uses Cloudflare Turnstile. Check whether the cookie banner needs to mention it (Turnstile is a security check, not analytics).

Acceptance:
- `npm run build` passes.
- A real submission on production reaches Formspree and lands on `/thank-you/` (GA4 `generate_lead` still fires there).
- A direct `curl -X POST https://formspree.io/f/mwlkajrw` with no token is rejected by Formspree.
- Filling `_gotcha` sends nothing.

## Phase 2: ContactWithGlobe section

Setup
- [x] Install only what is needed: `d3-geo`, `topojson-client`, `world-atlas` (`lucide-react` skipped: three inline SVG icons, matching how the repo already draws icons), plus types `@types/d3-geo`, `@types/topojson-client`, `topojson-specification`. Use `d3-geo` rather than all of `d3` (the globe only needs the projection and path maths).
- [x] Do NOT add `motion`: the project already has `framer-motion` 12, which is the same library under its older name. Import from `framer-motion` like the other components.
- [x] Under D2-recommended, skip `class-variance-authority`, `@radix-ui/react-slot`, `@radix-ui/react-separator` and the shadcn Button: use the site's existing `.btn .btn--primary .btn--lg` and a plain `<hr>`. (If Ed picks Tailwind/shadcn instead: add Tailwind v4 via `@tailwindcss/vite`, a `@/*` alias in `tsconfig.json`, `components.json`, `clsx` + `tailwind-merge` in `cn`, and `src/components/ui/button.tsx`.)
- [x] Why the `ui` folder matters: 21st.dev/shadcn components import each other from `components/ui/...`. This repo already has `src/components/ui/` with 13 files, so the new file goes there and nothing needs moving.

Build
- [x] `src/components/ui/contact-with-globe.tsx`: header pill, description, left column (contact links + globe), right column form card. Split the globe into `src/components/ui/wireframe-globe.tsx` to keep each file small.
- [x] Props from Astro: `email`, `phoneDisplay`, `phoneTel`, `endpoint`, `turnstileSiteKey`, `services` (titles from the `services` collection + "Travel industry project", as today). Real details come from `src/consts.ts`: `info@cumulusdigital.co.uk`, `020 8050 4754` / `+442080504754`.
- [x] Colours: every rose value becomes `var(--cyan)` `#005b90` (hover `--cyan-deep` `#00486f`); zinc neutrals become the `--lt-*` tokens; teal `--cyan-lt` `#5dc2d5` and `--wash` `#e8f6f9` only for globe lines and tints, never for text on white. Fonts stay Satoshi; card radius and hairline borders follow the existing tokens (no drop shadows, per the stylesheet header).
- [x] Styles in a new `CONTACT WITH GLOBE` block in `global.css`, reusing `.form-field`, `.form-row`, `.field-error`, `.form-status` so inputs match the rest of the site.
- [x] Form: field names stay `name`, `email`, `phone`, `service`, `message`, plus new `company`, so Formspree emails keep the same columns. Every input has a `<label htmlFor>`; errors use `aria-invalid` + `aria-describedby`; status line is `role="status" aria-live="polite"`. Port the validation rules and messages from `ContactForm.astro:66-108`.
- [x] Submission: same flow as today (fetch to Formspree with `Accept: application/json`, button disabled + "Sending…", redirect to `/thank-you/`, error message with the email address, mailto fallback when no endpoint). Include `_gotcha` and the Turnstile token.
- [x] Turnstile in React: load the script with `?render=explicit`, `turnstile.render()` in an effect, `turnstile.remove()` on unmount, reset after failure.
- [x] Globe: import `world-atlas/land-110m.json` from the npm package (about 55 KB, bundled and cached with the site) with a dynamic `import()` so it loads after the form is usable. No runtime fetch to cdn.jsdelivr.net: one less third party, no failure if the CDN is slow, nothing to allow if a CSP is added later.
- [x] Globe is decorative: `aria-hidden="true"`, fixed aspect-ratio box so nothing shifts when it loads, rotation paused when off-screen or the tab is hidden.
- [x] Reduced motion: `useReducedMotion()` from framer-motion; when set, no fade-ins and the globe is drawn once and does not rotate. Fade-ins otherwise follow CLAUDE.md: opacity + max 24px translate, 0.6-0.8s, `viewport={{ once: true }}`.
- [x] `src/pages/contact.astro`: replace the `<section class="section">` block (form + aside) with `<ContactWithGlobe client:visible ... />`. Keep `ContactForm.astro` in the repo until the new section has been live and receiving enquiries for a week, then delete it and its unused CSS.
- [x] `client:visible` means the form is not interactive until the React code loads. Give the server-rendered `<form>` a real `action` + `method="POST"` so a very early submit still reaches Formspree.
- [x] `design-system/components/contact-form.html` regenerated (2026-11-11) from updated markup in `design-system/build.mjs`: the cwg card with all six fields, required markers, an error state and a Turnstile slot placeholder.

Acceptance:
- `npm run build` passes, still 64 pages, no new warnings.
- `/contact/` has exactly one `h1`; all six fields have linked labels; tab order is top to bottom; honeypot is skipped by Tab.
- No requests to `cdn.jsdelivr.net`; the only new third-party host is `challenges.cloudflare.com`.
- No rose/pink or zinc hex values left in the component (`grep -i "rose\|zinc"` returns nothing).
- JS added to `/contact/` is reported (before/after sizes from the build output); other pages unchanged.
- With "reduce motion" on, nothing animates.

## Phase 3: verification

- [x] `npm run build` and `npm run preview`.
- [x] Dev submit with Cloudflare's test keys (site key `1x00000000000000000000AA` always passes, `2x00000000000000000000AB` always fails) to check both paths without burning real challenges.
- [x] (Done on production instead, see Launch.) One real end-to-end submission on a Vercel preview, confirmed in the Formspree inbox with all six fields present, then `/thank-you/` shown.
- [x] Honeypot: set `_gotcha` in devtools, submit, confirm no network request.
- [x] Validation: empty submit focuses the first bad field; bad email shows the email message.
- [x] Playwright (already a devDependency; Chromium is at `/opt/pw-browsers/chromium` in this environment): screenshots at 1440x900 and 430x932, assert zero console errors and zero failed requests, check the Turnstile iframe is present.
- [x] Keyboard-only pass and a contrast check on the navy-on-white text (see "Accessibility fixes" below).
- [ ] After a week live: compare spam count in Formspree against the week before.

## Risks / open questions

- Formspree plan: the Turnstile setting may be plan-gated. If it is not there, D1 fallback applies (adds a server function and a secret in Vercel).
- Turnstile needs each hostname registered. Vercel preview URLs change per deploy, so previews may need the test keys.
- A determined human spammer passes Turnstile. It stops scripts, not people; Formspree's spam filter is the second layer.
- Globe cost: `d3-geo` + `topojson-client` + the 55 KB map, on the contact page only. If the page gets noticeably heavier, fall back to a pre-drawn static SVG globe.
- CLAUDE.md lists Tailwind and `motion` as defaults for new projects. This existing repo deliberately uses neither, so the plan follows the repo.


## Review (2026-11-10)

### What was built
- `src/components/ui/contact-with-globe.tsx`: the ported section. Pill, "Get in *touch*" as an `h2` (PageHero keeps the only `h1`), lede, three contact rows (email, phone, "Based in Surrey / Monday–Friday, 9am–5:30pm"), and the "Send a message" card with a dotted rule, Full name + Company row, Email, Phone + "What do you need?" row, Message, Turnstile slot, and the navy `.btn--primary` with an arrow that nudges on hover. Fade-ups (opacity + 24px, 0.7s, once) run after hydration only, via `use-fade-in.ts` and framer-motion's `animate`, and only on blocks still below the fold. The server HTML is always fully visible.
- `src/components/ui/wireframe-globe.tsx`: d3-geo orthographic globe, starts centred on Surrey with a navy pin, turns about once every 90s, drag to rotate, paused off-screen (IntersectionObserver) and in hidden tabs, no auto-rotate with reduced motion. Sphere and graticule are server-rendered; land (`world-atlas/land-110m.json`) and `topojson-client` load as lazy chunks after hydration. Bottom fade is a CSS mask.
- `src/components/ui/use-turnstile.ts`: explicit-render Turnstile hook (load once with a 15s timeout, render `flexible`, or `compact` when the slot is under 300px, reset, remove on unmount; a missing widget id counts as failed).
- `src/components/ui/use-fade-in.ts`: the post-hydration fade-up.
- `src/pages/contact.astro`: PageHero kept; the old form + "Prefer to talk?" aside replaced by `<ContactWithGlobe client:visible ...>`. The aside was removed because the new left column carries all four of its items. Services still come from the `services` collection (plus "Travel industry project").
- `src/consts.ts`: `TURNSTILE_SITE_KEY` from `PUBLIC_TURNSTILE_SITE_KEY`, empty by default. `.env.example` documents it and the test key `1x00000000000000000000AA`.
- `src/styles/global.css`: new `CONTACT WITH GLOBE` block, existing tokens only; reuses `.form-field`, `.form-row`, `.field-error`, `.form-status`, `.form-spinner`, `.eyebrow`, `.section-title`.
- Kept, unused for now: `src/components/ContactForm.astro` and the `.contact-grid` / `.contact-aside` CSS. (Deleted 2026-11-11, see Launch.)

### Behaviour kept
Same field names plus `company`; same validation rules and messages (blur, live clear, focus first bad field, "Please check the highlighted fields."); honeypot drop before anything else; "Sending…" with disabled button and spinner; `Accept: application/json` POST; `/thank-you/` redirect (GA4 `generate_lead` unchanged); error line with the email address; mailto fallback when no endpoint. Without JS the server-rendered form keeps `action` + `method="POST"` and native `required` checks, and a `<noscript>` line says JavaScript is needed to send the form and gives the email address (native posts will fail once Turnstile is enforced); JS switches to `noValidate` and the custom messages after hydration. Copy changed only to drop em dashes in the new messages.

Turnstile handling: no key, no widget and no request to Cloudflare. With a key: submit is blocked with "Please wait for the security check to finish, then send again." until a token exists (no reset, so a challenge in progress is not thrown away), or "The security check didn't load. Please refresh the page, or email us at …" if the script errors, hangs past 15s, or the widget fails (only then is it reset). After any failed send the widget is reset; a Formspree error mentioning captcha shows "The security check expired…".

### Verification (all observed)
- `npm run build`: passes, 64 pages, no warnings, with and without `PUBLIC_TURNSTILE_SITE_KEY`. Isolated `tsc --strict` on the new files: clean.
- Playwright against `astro preview`, 1440x900 and 390x844, run once per build (no key, and test key `1x00000000000000000000AA`): every check passed. Zero console errors; globe SVG has 4 paths with data (sphere, graticule, land about 48 KB of path data, pin); one `h1`; six fields with linked labels; no horizontal overflow; no requests to cdn.jsdelivr.net; empty submit shows the three messages with `aria-invalid` + `aria-describedby` and focuses Full name; bad email shows the email message; honeypot-filled submit sends nothing; mocked 500 shows the error and re-enables the button; mocked 200 posts `name, company, email, phone, service, message, _gotcha` (+ `cf-turnstile-response` with the test key, real Cloudflare widget showed "Success!") with `Accept: application/json` and lands on `/thank-you/`. Formspree was intercepted with `page.route`; nothing was sent to it.
- Turnstile script blocked: submit shows "The security check didn't load…" and posts nothing.
- No key build: no `.cwg-turnstile` element and no request to challenges.cloudflare.com.
- Reduced motion emulated: land path identical after 1.5s, `data-rotating="false"`, card fully visible. Normal motion: path changes, `data-rotating="true"`. Drag rotates in both.
- JS disabled: form has `action="https://formspree.io/f/mwlkajrw"` `method="POST"`, card opacity 1, sphere/graticule/pin rendered.
- Empty endpoint build: submit opens `mailto:info@cumulusdigital.co.uk?subject=Project enquiry: general` with Company in the body.

### JS cost on /contact/ (gzip -9, after the review fixes)
- Island `contact-with-globe.*.js` (component + d3-geo): 35.9 KB raw / 13.7 KB gzip. With its static imports (React runtime shared with the hero island, plus a 20.5 KB gzip framer-motion core chunk for `animate`): 41.1 KB gzip in total.
- Lazy after hydration: `topojson-client` 6.9 / 2.6 KB, `land-110m` 55.3 / 20.9 KB.
- The section no longer pulls in the full framer-motion `proxy` chunk (40 KB gzip in the first version). Rollup re-split framer-motion into `proxy` + `single-value`, so those hashes changed, but no page loads new code beyond this island.

### Ed's remaining steps
1. Cloudflare > Turnstile > Add widget for `cumulusdigital.co.uk` and `www.cumulusdigital.co.uk` (add `localhost` if testing locally), Managed mode.
2. Formspree > form `mwlkajrw` > Settings > CAPTCHA > Cloudflare Turnstile > paste the **secret** key. Confirm the plan offers this setting; leave enforcement off for now.
3. Vercel > Project > Settings > Environment Variables: `PUBLIC_TURNSTILE_SITE_KEY` = the **site** key, Production.
4. Redeploy (the key is read at build time).
5. Test on production: the widget shows, a real enquiry reaches Formspree with all fields, `/thank-you/` loads.
6. Then turn on Formspree CAPTCHA enforcement and check a `curl -X POST` with no token is rejected.
7. Add the one-line Turnstile mention to the privacy page at the same time.
8. Answer D6 (info@ or hello@). Done: info@.

### Remaining risks
- Vercel preview URLs are not registered hostnames, so the widget errors there unless the test key is set for Preview.
- Once enforcement is on, a visitor without JS (or with Cloudflare blocked) cannot submit; the email link is the fallback.
- Turnstile stops scripts, not people; Formspree's own spam filter is the second layer.
- `design-system/components/contact-form.html` is stale (see Phase 2).

### Review fixes (second pass, 2026-11-10)
An independent review found these; all fixed and re-verified:
1. The four fade wrappers were server-rendered at `opacity:0; translateY(24px)`, so a slow or failed JS bundle left the form invisible. Now nothing is hidden in the HTML (0 `opacity` styles inside the island markup); the fade is applied after hydration only to blocks below the fold. The `<noscript>` style override in `contact.astro` was removed as redundant, as was the reduced-motion `!important` rule.
2. `<noscript>` line under the submit button: "JavaScript is needed to send this form. Please email us at info@cumulusdigital.co.uk instead."
3. 24px horizontal scroll at 320px: the mobile grid is now `minmax(0, 1fr)`, the form rows use `minmax(0, 1fr)` and inputs have `min-width: 0; width: 100%`.
4. Turnstile overflowed narrow cards (slot 274px at 360px, widget 300px): `flexible` when the slot is at least 300px, `compact` below that, with a 145px reserved height under 420px.
5. Missing token no longer resets the widget unless it has failed.
6. Script load times out after 15s; `render()` returning no id marks it failed.
7. Globe drag ignores non-primary pointers and non-left buttons; honeypot early return clears any stale status text.

Re-verified (observed): `npm run build` passes (64 pages, no warnings) with and without the test key; the full Playwright script passes in both builds, plus new checks:
- All `/_astro/*.js` requests aborted at 390x844: pill, details, links, card and globe all have computed opacity 1, and the form still has the Formspree `action` and `POST`.
- Fade still works: the below-fold globe goes 0 -> 1 when scrolled to.
- `scrollWidth` equals the viewport at 320, 360 and 390, with zero console errors.
- Test key: Turnstile fits its slot at 320 (230px slot, compact), 360 (270px, compact) and 390 (300px, flexible).
- Turnstile script aborted, and separately left hanging for 16.5s: both show "The security check didn't load…" and post nothing.

## Launch (2026-11-10)

- [x] PR #112 (globe contact section + Turnstile) squash-merged into `main` on 10 Nov 2026 as `7d42dec`. Production was live within about 30 seconds of the merge.
- [x] Production HTML on `cumulusdigital.co.uk/contact/` carries the real Turnstile site key, not the `1x00000000000000000000AA` test key.
- [x] Ed confirmed a real end-to-end submission on production with Formspree CAPTCHA enforcement switched on.
- [x] Privacy line: Turnstile disclosure is on `/privacy/` (`ba0b78d`).
- [x] Email decision (D6): `info@cumulusdigital.co.uk`; TODO removed from `src/consts.ts`.
- [x] Cleanup (2026-11-11): deleted `src/components/ContactForm.astro` and its now-unused `.contact-grid` / `.contact-aside*` CSS. Shared form CSS (`.contact-form`, `.form-row`, `.form-field`, `.form-honeypot`, `.form-status`, `.form-spinner`, `.field-error`) stays because the new section uses it. Design-system contact form specimen regenerated.
- Still open: Formshield / domain restriction check (Phase 0), the one-week spam comparison (Phase 3). Keyboard and contrast pass done (2026-11-13, below).

## Design-system bundle refresh (2026-11-12)

Every page under `design-system/` still inlined the pre-redesign navy/Montserrat stylesheet; only `components/contact-form.html` had been regenerated (in #113, which this work stacks on).

- [x] Read both build scripts; list what each inlines and every stale font or class reference.
- [x] `build-styleguide.mjs`: replace the old contact form with the live cwg card, shared with `build.mjs` via `design-system/shared.mjs`; embed Satoshi + Instrument Serif instead of Montserrat / Hanken Grotesk / JetBrains Mono.
- [x] `build.mjs`: link the same fonts as `BaseLayout.astro`; update palette swatches and type labels to the current tokens.
- [x] Regenerate all pages, run both scripts again, confirm zero diff.
- [x] Grep output and scripts for `contact-grid`, `contact-aside`, Montserrat and other removed classes or fonts.
- [x] Playwright screenshots and computed-style checks against the built site.
- [x] `npm run build` passes; nothing changed under `src/`.

## Accessibility fixes (2026-11-13)

Ten fixes from the audit of `main` at `5ea11d7`, checked with Playwright and axe-core against a test-key build.

- [x] Contrast: new `--error` token `#c0392b` for `.field-error`, `.form-status--error` and the invalid border (5.44:1 on white; was `#d4485f`, 4.29:1). Form control borders use the new `--field-border` token `#8a8a8f` (3.44:1; was `#e4e4e8`, 1.27:1). Card, pill and divider borders are unchanged.
- [x] Focus: inputs show a 2px navy outline (7.24:1); a focused invalid field stays red.
- [x] Skip link: "Skip to content" is the first thing on every page and moves focus to `<main id="main">`. All 64 built pages have exactly one `<main>` and one skip link.
- [x] Focus not obscured: `scroll-padding-top: 6.5rem` keeps focused fields below the fixed header. While the cookie banner shows, `scroll-padding-bottom` uses the banner's height, and focused fields it overlaps are scrolled clear. On phones there's also bottom padding for the sticky CTA bar.
- [x] The cookie banner is second in tab order while it shows; it is still drawn in the same place on screen.
- [x] Submit button: `aria-disabled` instead of `disabled`, so focus stays on it after a failed send and repeat clicks while sending are ignored (mocked 500: one request, focus kept).
- [x] Status messages: two live regions are always present, `role="status"` for "Sending…" and `role="alert"` for errors. "Please check the highlighted fields." clears once every field is fixed.
- [x] The "* Required" key now sits above the first field.
- [x] The globe stops turning on its own after 5 seconds; dragging still works, and with reduced motion it never turns. With reduced motion the send spinner doesn't spin either.
- [x] Results: axe found 0 violations on `/contact/` (default and error states). On `/` it found one existing `heading-order` issue in the footer `h4`, which this work didn't touch. No sideways scrolling at 320 or 390px on `/contact/`, `/` or `/about/`. The only console error was the deliberately mocked 500.
- [ ] Follow-up: regenerate the design-system contact form specimen so it picks up the new border, focus and error colours.

## AI visibility release, PR #134 (2026-12-22)

Confirmed by Ed on 22 Dec 2026:

- Cumulus is a website design company first; software is secondary and is not used in schema, metadata or `llms.txt` as the business type.
- Opening hours are Monday to Friday, 09:00 to 17:30. Founded 2015.
- The 22 December AI visibility baseline is locked.

- [x] Merge current `main`; `terms-conditions.astro` matches `main` exactly.
- [x] One list of eight services in `src/consts.ts`, web design first, feeding the schema. Footer, service cards and `llms.txt` follow the same order.
- [x] Schema: contact point and a service catalogue added; each service links back to the business. Unconfirmed alternate name and slogan removed. Area only, no street address or postcode.
- [x] `npm run build` passes with 71 pages; the sitemap has 70 URLs.
- [x] JSON-LD parses on every page, catalogue URLs resolve, and all 85 FAQ answers are visible on their pages.
- [x] Screenshots at 1440px and 390px: service cards, `/services/` and footer show no layout breaks or sideways scrolling.
- [x] `astro.config.mjs`: the history fetch stops after 30 seconds and its logged error hides credentials. A refused and a hung fetch both still built 71 pages, without `lastmod` dates.
- [x] Independent review of `b556d20` found no blockers. Two follow-ups done: `llms.txt` no longer states weekend closure, and the address comment in `src/consts.ts` now covers schema only.
- [x] Vercel preview passed on the final commit; squash merged as `e76bd3e`.
- [x] Production deployment succeeded; 12 redirects checked, each a single 301 to a page that returns 200.
- [x] Live checks passed: all 70 sitemap pages return 200 with the new schema.

### Follow-up wording (2026-12-22)

- [x] About page meta description and opening line lead with web design.
- [x] The SEO service is titled "SEO" on the homepage card, `/services/`, the contact form options and `llms-full.txt`. URLs and anchors are unchanged.
- [ ] Merge and confirm the new wording live.

## Free AI visibility check: honest claims, links, fuller page (2026-12-24)

Plan (branch `claude/busy-brown-a2tgao`; backend read only):

- [x] Claims: title and meta already said ChatGPT; h1, lede and orbit caption now say the free check asks ChatGPT. `AiAudit.tsx` pitch no longer promises Maps top 3 or that ChatGPT will recommend you. Orbit stays as decoration.
- [x] Links to `/ai-visibility-audit/`: text links on `/services/ai-seo/` (hero and closer, paid audit button kept as the only primary), a line under the homepage FAQ, a sentence in `how-to-get-cited-by-ai`, and `public/llms.txt` key pages.
- [x] Below the tool card (`src/components/audit/`): example report (made-up plumber, only sections the real report has), how it works, how it's scored, check it yourself, FAQ with FAQ JSON-LD, free check vs working with us.
- [x] Facts checked against `public_audit_service.py`, `public_audit_report.py`, `report.html` and `public_audit_guards.py`. Scoring: an answer counts if it names the business (or a variation) or links to its site; the report badges each answer Named 1st/2nd…, Listed or Missing; bands Strong 70%+, Fair 40 to 69%, Weak under 40%.

Results:
- [x] `npm run build`: 71 pages, complete. No test or lint scripts exist.
- [x] Built `/ai-visibility-audit/`: Gemini, Perplexity and Claude don't appear in the page text; Grok and Copilot only as the hidden orbit labels; AI Overviews only in the "working with us" column.
- [x] FAQPage JSON-LD parses, 7 questions, each answer appears word for word on the page.
- [x] Screenshots at 1440px and 390px: no sideways scroll on `/ai-visibility-audit/`, `/services/ai-seo/` or `/`. Tool card still directly under the hero.
- [ ] Review the copy and check the Vercel preview, then merge.

### Review fixes on `5508ce2` (2026-12-24)

- [x] FAQ privacy answer ends "See our privacy notice." (`/privacy/` doesn't cover the free check yet; `privacy.astro` left alone).
- [x] Removed "most people use" from the orbit caption and the FAQ (and so the JSON-LD).
- [x] Orbit caption no longer cut off on phones: `max-width: min(26rem, calc(100vw - 2rem))`. Caption box at 390px is x 16 to 374; at 1440px, 512 to 928.
- [x] "it can search the web as it goes" (the backend doesn't force a web search).
- [x] Sample names are invented: Quillbrook Plumbing, Tollwick Plumbers, Larkspire Heating, Ottercombe Gas Services. A web search for each found no UK firm with that name.
- [x] The email carries a link to the full report: copy on the page, How it works step 4 and the compare column say so.
- [x] Sample rivals chart matches the real one: "You" first, bar widths out of answers received, with the report's note under it.
- [x] Scoring explains all five badges, including "Mentioned" and "No answer".
- [x] FAQ adds three full reports per email address in 30 days.
- [x] "Up to 20 questions" on the page, meta, tool card, AI SEO page, homepage, blog and `llms.txt`; the FAQ says the report shows how many were asked.
- [x] `npm run build` complete; FAQPage JSON-LD parses and all 7 answers match the page text; no sideways scroll at 1440 or 390.

## Free AI visibility check: email confirmation step, frontend (2026-12-25)

Plan (branch `claude/busy-brown-a2tgao`, restarted from main at 4c86830; backend read only, its switches stay off; production used only for one read of `GET /public/audit/config`, which answered `email_first: false, fast_route: false`):

- [x] Mode: `AiAudit.tsx` reads `GET /config` on load. If it fails or `email_first` is false, the flow is today's, request for request.
- [x] Email-first "Check your details": name, email and the marketing tick box (moved from the gate, same wording) before the run button, with one line on the confirmation link (and the fast-route domain from `/lookup` when the server gives one).
- [x] Link route, "Check your inbox": masked address, spam hint, Resend (countdown from `resend_after_seconds`, `sends_left`), "Use a different email" (cancel, back to the form; a cancel that lost to a confirmation goes on to the results). Polls `GET /requests/{handle}` every 5 s and at once on `visibilitychange`, `focus` and `pageshow`. Pending state in `localStorage` (`cd_audit_pending`), cleared when confirmed, expired or cancelled.
- [x] Confirm landing (`?confirm=`): `POST /confirm/preview`, then "Start my check for {brand}" with the towns and a Turnstile-backed button that posts `/confirm`. Never on page load. Success goes to the running state and strips `?confirm=` with `history.replaceState`. Friendly 410, 429 and 503 messages.
- [x] Teaser with email-first on: no gate and no "Open the report"; "We've emailed your full report to j***@domain" once `report_sent`, else "We'll email it when it's ready". Quiz answers also go to `POST /{token}/quiz`.
- [x] Switch flipped mid-session: 409 `reload` reloads `/config` and shows the email fields; a check started before the switch can still unlock (Turnstile, pending shape, 409 `confirm_required`).
- [x] Copy: How it works step 4, the "What happens to my details?" FAQ and the compare column in wording true in both modes; `content.ts` and the FAQ JSON-LD match the page word for word. UK English, no em or en dashes. `privacy.astro` and the privacy blurb under the tool untouched (awaiting Ed).
- [x] Accessibility: labels, `aria-live` status, focus moved to the new state's heading, works at 390px.

Acceptance criteria:
- `npm run build` passes; FAQPage JSON-LD parses and each answer appears word for word on the page.
- Playwright against the built site with the API mocked (route interception, deviceScaleFactor 1), at 1440 and 390: (a) mode off, whole flow as before including the gate and "Open the report", and no `contact` or `turnstile` sent where today's page sends none; (b) link route: pending, resend countdown, cancel, confirmed by poll, running; (c) confirm landing: preview, button, success, URL cleaned, and a plain load never calls `/confirm`; (d) fast route; (e) expired link; (f) 409 `reload` mid-session; (g) a reload resumes the pending state. No sideways scroll at 390px.
- Screenshots of each key state in the scratchpad (`fe-*.png`).

Results (25 Dec):
- [x] Built in `src/components/AiAudit.tsx` with small helpers: `audit-api.ts` (client, messages, mode, pending and contact storage, masking), `AuditContact.tsx` (email fields), `AuditInbox.tsx` ("Check your inbox" and its expired state), `AuditLanding.tsx` (the confirm page), `use-email-link.ts` (inbox and landing logic), `use-request-poll.ts` (5 s poll plus `visibilitychange`, `focus`, `pageshow`).
- [x] Decisions: `?confirm=` is removed on success and on a dead link, so a reload before pressing the button still works; the run button reads "Email me my link" unless the address matches the fast-route domain from `/lookup` (the server still decides); only the masked address is stored; the confirm page never knows the address, so its teaser says "the address you confirmed"; a page loaded with the switch off sends the gate exactly as today and retries with Turnstile only after a 403, when `/config` now says on.
- [x] Copy: How it works step 4 now reads "We email you a link to the full report, with every question, answer and source."; the details FAQ adds "If we email you a link to confirm your address, your report goes out once you’ve used it."; the compare column already said "with the link sent by email", true in both modes, so it is unchanged. The privacy blurb under the tool is unchanged (its new wording waits for Ed, L8).
- [x] Found and fixed: at 390px the "Check your details" card was wider than the screen (the services fieldset kept its min-content width), so text and fields were cut off on main too. `.audit-card` and `.svc-picker` now use `minmax(0, 1fr)` and the fieldset `min-width: 0`. Also `AnimatePresence initial={false}`, so the first card is no longer server-rendered at `opacity: 0` (the lesson on hidden SSR content).
- [x] `npm run build`: 71 pages, complete. FAQPage JSON-LD: 7 of 7 answers match the page word for word. No em or en dashes in the page text. `tsc --noEmit` clean for the changed files (one unrelated existing error in `hero-3.tsx`).
- [x] Playwright (scratchpad `fe-test.mjs`, built site, API and Turnstile mocked, deviceScaleFactor 1, 1440 and 390): off, `/config` failing, link route, confirm landing, fast route, expired link and expired request, 409 `reload` and an old check unlocking after the switch, reload resuming the inbox, and a cancel that lost to a confirmation. All pass at both widths with no sideways scroll at any screenshot. With the switch off, every API call except the new `GET /config` is identical (method, path and body) to main's build. `POST /confirm` appears only after the button press.
- [ ] Not done here: real inboxes (Gmail, Outlook Safe Links, iCloud), real phones (iOS Mail to Safari and back, Gmail app on Android), the real Turnstile widget in an in-app browser. Needs the app's I4 run with the switch on in a test setup.

## Free AI visibility check: email confirmation fixes from review (2026-12-25)

An independent review of 6592bc8 found it safe with the switch off, but asked for these fixes before email-first goes on. Same rules: site repo only, no backend changes, no deploy, no PR, and a Playwright probe for each fix.

Plan:
- [x] 1. The confirm secret must not reach analytics. An inline script at the top of this page's `<head>` (new `head-start` slot in `BaseLayout`, ahead of every stylesheet, font and script) moves `?confirm=` into `sessionStorage` (`cd_audit_confirm`, plus a window variable) and removes it with `history.replaceState`. The component reads it from there, so a reload still works. It is cleared on success, on 410 and on "Start again". `CookieBanner` passes `page_location` without `confirm` to `gtag('config')`. The page sets `<meta name="referrer" content="strict-origin">`.
- [x] 2. During 409 and 403 recovery, `/config` gets a 5 s timeout (AbortController). If it fails, or a 409 comes with the switch still off, the page says to refresh rather than leaving a stuck button or a step with no fields.
- [x] 3. Inbox poll: network errors and 5xx back off (5, 10, 20, 40, then 60 s). It stops after the link's lifetime (`confirm_hours` from `sentAt`) or after 30 minutes hidden, and starts again on focus or visibility. Wake-ups less than 1 s after the last poll are merged.
- [x] 4. Email field: the hint sits outside the `<label>`, so the field's name is just "Email" and the hint is read through `aria-describedby`.
- [x] 5. A `cd_audit_pending` entry older than its `confirm_hours` is dropped on load, so the saved check (`cd_audit`) shows.
- [x] 6. The teaser no longer says "We've emailed your report", because `report_sent` can mean another contact was sent it. It now says "Your full report is on its way to j***@domain. Check your inbox shortly."
- [x] 7. Quiz answers are tied to their check (`cd_audit_quiz_for`). Answers saved by main without that key belong to the check saved at load, so visitors partway through keep them. A different check starts with a fresh quiz.
- [x] 8. (Coordinator follow-up) A double tap on "Start my check" sends one `POST /confirm`. Once one has started the check, any later 410 or error is ignored.

Acceptance criteria:
- `npm run build` passes, and the FAQPage JSON-LD matches the page text.
- Each fix has a Playwright probe in `fe-test.mjs`. The full suite and the reviewer's probes pass at 1440 and 390.
- With the switch off, the API calls match main's build exactly, apart from `GET /config`.

Results (25 Dec):
- [x] `npm run build` is complete, and the FAQPage JSON-LD matches the page: 7 of 7 answers, word for word. There are no em or en dashes in the added lines, and `tsc` reports no errors in the changed files.
- [x] New probes, all passing at 1440 and 390:
  - `galeak2`: GA consent granted, with a `?confirm=` link. No request after the document carries the secret in its URL or Referer. gtag.js and Turnstile both load after the strip and see only the clean URL.
  - `gabelt`: the head script is removed, and `gtag('config')` still gets a clean `page_location`.
  - `confighang`: a 409, then `/config` hangs. After about 6 s the page shows "refresh" and the button works again.
  - `pollback`: polls under repeated 503s are spaced 5, 10 and 20 s apart. Polling stops after the lifetime and resumes on focus.
  - `pollhidden`: polling stops after 30 minutes hidden and resumes when the tab is visible again.
  - `emailname`: the accessible name is exactly "Email".
  - `stale`: a 25-hour-old pending entry is dropped and the results show.
  - `second`: the "on its way" wording.
  - `quizkey`: check B never receives A's answers.
  - `doubletap`: one `/confirm` per double tap.
  - `doubletap410` and `doubletap503`: the in-flight guard is cut out of the bundle so two calls really go. The first returns 200 and the second a late 410 or 503, and the page stays running.
- [x] Full `fe-test.mjs`: 44 pass, 0 fail (22 scenarios at 1440 and 390). Reviewer's `probe.mjs` (run at both widths): 22 pass, 0 fail.
- [x] Switch off: on `off` and `configfail` at 1440, the API calls match main's build exactly (12 calls each, by method, path and body), apart from `GET /config`.

### Referrer policy and empty business name (two small tweaks)
- [x] Referrer policy is now `strict-origin-when-cross-origin` (confirmed in the built `dist/ai-visibility-audit/index.html`).
- [x] Confirm page with no business name: heading reads "Your free check" and the button "Start my free check" (checked at 1440 and 390).
- [x] `npm run build` passes. Reviewer's probes: 22 pass, 0 fail.
- [ ] `fe-test.mjs`: 42 of 44 pass. `galeak2` fails at both widths: the browser fetches same-origin CSS and images before the head script runs, so under the new policy their Referer includes `?confirm=`. No other site receives it. To close it, keep `strict-origin` in the meta tag and have the head script relax it after stripping.
- Referrer policy put back to `strict-origin`; probes 22 of 22; `galeak2` passed 7 of 12 runs, each failure being the same-origin `favicon-32x32.png` request carrying `?confirm=` in its Referer.

### Free check: accurate wording about business names in the questions
- [x] Step 2 of "how it works" no longer says the business name is never in the questions. It now says we don't add it, and what the questions are written from. It was the only copy of the claim; no FAQ answer carried it.
