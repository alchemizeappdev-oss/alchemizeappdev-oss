# Site Build Audit — Premium Standard Checklist

> **How to use:** Copy this file per project (`audit-[projectname].md`). Fill the header, work top to bottom. A site is **ship-ready / premium grade** only when every **[CRITICAL]** item passes *and* Lighthouse hits the thresholds in §0. **[POLISH]** items are what separate "works" from "$5k."

```
Project:
URL:
Stack:                        (e.g. Next.js 15 / Vite + React)
Breakpoints tested:           375 / 768 / 1440
Browsers tested:              Chrome / Safari / one Android
Date / Auditor:
RESULT:   ☐ Ship-ready    ☐ Needs work (see Fix Log)
```

---

## §0 — The Bar (thresholds, non-negotiable)

Run Lighthouse in mobile mode (incognito, throttled). Targets:

- [ ] **[CRITICAL]** Performance ≥ 90
- [ ] **[CRITICAL]** Accessibility ≥ 95
- [ ] **[CRITICAL]** Best Practices ≥ 95
- [ ] **[CRITICAL]** SEO ≥ 95

Core Web Vitals (field or lab, mid-tier mobile / 4G throttle):

- [ ] **[CRITICAL]** LCP < 2.5s
- [ ] **[CRITICAL]** CLS < 0.1
- [ ] **[CRITICAL]** INP < 200ms

**Tools:** Chrome DevTools Lighthouse · PageSpeed Insights · WebPageTest · axe DevTools or WAVE (a11y) · DebugBear (CWV field data).

---

## §1 — Performance & Loading

- [ ] **[CRITICAL]** Critical content is in the initial HTML (SSR/SSG/pre-render — not blank-then-hydrate).
- [ ] **[CRITICAL]** All images served as AVIF/WebP with responsive `srcset`.
- [ ] **[CRITICAL]** Every image/video has explicit `width`/`height` (or aspect-ratio) — zero layout shift.
- [ ] **[CRITICAL]** No console errors on load.
- [ ] LCP image and primary font are `preload`ed.
- [ ] Below-the-fold images/iframes lazy-loaded.
- [ ] JS code-split by route; no single bundle > ~200KB gzipped.
- [ ] No render-blocking scripts/stylesheets.
- [ ] **[POLISH]** Routes prefetched on hover/intent.
- [ ] **[POLISH]** Fonts use `font-display: swap`; ≤ 2 families, ≤ 4 weights.

## §2 — Mobile-Native Feel *(the signature layer)*

- [ ] **[CRITICAL]** Zero horizontal overflow at every breakpoint.
- [ ] **[CRITICAL]** All touch targets ≥ 44×44pt; adequate spacing between them.
- [ ] **[CRITICAL]** `safe-area-inset` respected (notch/home-bar) — `viewport-fit=cover`.
- [ ] **[CRITICAL]** Primary actions reachable in the bottom thumb-zone.
- [ ] Scroll holds 60fps on a mid-tier device; momentum feels native.
- [ ] One motion system — consistent spring/timing constants everywhere.
- [ ] Tap feedback on every interactive element (~0.97 scale / opacity, ≤100ms).
- [ ] Modals are bottom sheets with drag-to-dismiss + backdrop scrim.
- [ ] Page/section transitions ≤ 300ms and interruptible.
- [ ] **[POLISH]** Sticky CTA hides on scroll-down, reveals on scroll-up.
- [ ] **[POLISH]** Skeletons (not spinners) for async content.
- [ ] **[POLISH]** Mobile feels *better* than desktop, not like a shrunk desktop.

## §3 — Visual Design & Hierarchy

- [ ] **[CRITICAL]** One clear primary CTA per screen; everything else is secondary.
- [ ] Consistent spacing scale (4/8px system) — no arbitrary one-off margins.
- [ ] Type hierarchy via size + weight + spacing, not color tricks.
- [ ] Color palette is constrained (neutrals + one accent); used consistently.
- [ ] Icons from one set, one weight, aligned to the grid.
- [ ] Depth used sparingly (subtle shadow/blur) — not on everything.
- [ ] **[POLISH]** Layout has intentional rhythm; not every section is hero→cards→CTA.
- [ ] **[POLISH]** No element competes with the primary action for attention.
- [ ] **[POLISH]** Empty/loading/error states are designed, not default.

## §4 — Content & Credibility

- [ ] **[CRITICAL]** No filler copy ("innovative solutions," "cutting-edge," "future-ready," "empowering").
- [ ] **[CRITICAL]** No fabricated data, fake metrics, or implied capabilities the business doesn't have.
- [ ] Copy is specific to the actual offer/industry/audience.
- [ ] Trust signals surfaced (real certs, credentials, clients, numbers, guarantees).
- [ ] Clear value proposition above the fold (what it is + who it's for, in <5s).
- [ ] **[POLISH]** Headlines lead with outcome, not feature.
- [ ] **[POLISH]** Social proof / proof-of-work present where conversion matters.

## §5 — SEO & Structured Data

- [ ] **[CRITICAL]** Unique `<title>` + meta description per page.
- [ ] **[CRITICAL]** One `<h1>` per page; logical heading order (no skipped levels).
- [ ] **[CRITICAL]** Canonical tag per page.
- [ ] OG + Twitter card tags with a real 1200×630 OG image.
- [ ] JSON-LD schema: Organization + page-appropriate (Product/Service/FAQ/Breadcrumb/Article).
- [ ] `sitemap.xml` present and submitted; `robots.txt` correct.
- [ ] Semantic HTML (`<nav>`, `<main>`, `<article>`, `<footer>`) — not all `<div>`.
- [ ] All images have meaningful `alt` text.
- [ ] **[POLISH]** Internal linking connects key pages.
- [ ] **[POLISH]** Content readable by AI crawlers (present in HTML, not JS-only).

## §6 — Accessibility (WCAG AA)

- [ ] **[CRITICAL]** Text contrast ≥ 4.5:1 (≥ 3:1 for large text/UI).
- [ ] **[CRITICAL]** Fully keyboard-navigable; visible focus states.
- [ ] **[CRITICAL]** All form inputs have associated `<label>`s.
- [ ] Images convey meaning via alt; decorative images `alt=""`.
- [ ] Interactive elements use correct roles (real `<button>`/`<a>`, ARIA only where needed).
- [ ] **[POLISH]** Respects `prefers-reduced-motion`.
- [ ] **[POLISH]** Modals/sheets trap focus and return it on close.

## §7 — Forms, Automation & Interactions

- [ ] **[CRITICAL]** Every form submits and the submission reaches a human (test end-to-end).
- [ ] **[CRITICAL]** Clear success AND error states; no silent failures.
- [ ] Inline validation with specific messages; no full-page reload.
- [ ] Optimistic UI / loading state on submit; retry on failure.
- [ ] **[POLISH]** Smart routing (inquiry type → correct inbox/CRM).
- [ ] **[POLISH]** Long forms auto-save to localStorage.
- [ ] **[POLISH]** Instant feedback on every action — feels like internal software.

## §8 — Functional Smoke Test *(the real one)*

Run at 375 / 768 / 1440, on Chrome + Safari + one Android:

- [ ] **[CRITICAL]** Every route returns 200 and renders content.
- [ ] **[CRITICAL]** Every button/CTA fires its intended action.
- [ ] **[CRITICAL]** Every internal + external link resolves (no 404/dead).
- [ ] **[CRITICAL]** Every modal/sheet/dropdown opens and dismisses correctly.
- [ ] **[CRITICAL]** No console errors/warnings through primary user flows.
- [ ] Every redirect lands correctly (www/non-www, http→https, trailing slash).
- [ ] All third-party embeds (maps, video, chat) load.
- [ ] **[POLISH]** Tested on slow 3G/4G throttle — still usable.

## §9 — Launch & Deploy Hygiene

- [ ] **[CRITICAL]** HTTPS enforced; valid SSL; HSTS.
- [ ] **[CRITICAL]** Custom domain wired; no exposed `*.vercel.app`/preview as the public URL.
- [ ] **[CRITICAL]** Custom 404 page (and 500 if applicable).
- [ ] Favicon + app icons + `theme-color` set.
- [ ] Analytics installed and firing (privacy-compliant).
- [ ] No dev artifacts shipped (console.logs, TODO comments, test routes, leaked keys).
- [ ] **[POLISH]** One canonical deploy — no duplicate/stale projects in the dashboard.

---

## Fix Log

| # | Issue found | Severity | Fix applied | Status |
|---|-------------|----------|-------------|--------|
| 1 |             | CRIT/POL |             | ☐ / ✅ |
| 2 |             |          |             |        |
| 3 |             |          |             |        |

---

## Sign-off

```
Critical items passing:   ___ / ___
Polish items passing:     ___ / ___
Lighthouse (mobile):  Perf ___  A11y ___  BP ___  SEO ___
CWV:  LCP ___s   CLS ___   INP ___ms

VERDICT:  ☐ Ship    ☐ Hold (blockers in Fix Log)
```
