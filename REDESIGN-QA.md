# Amanah Careers — Premium Hybrid redesign: handoff and verification

> Historical redesign QA, before the brand migration. Logo, contact and metadata assertions below refer to that earlier revision, not this rebrand.

## Implemented
- Responsive navy hero with custom career-support ecosystem and existing service labels; illustration stays visible on mobile, tablet and desktop.
- Refined white navigation, active-section styling, responsive menu, Escape/outside-click closing, desktop breakpoint reset and focus restoration on Escape.
- Responsive service bento grid with lightweight decorative CSS illustrations, differentiated comparison cards, connected process timeline, editorial feature rows, audience and eligibility cards.
- Improved participation and payment panels, dark final application panel, contact cards, ethical foundation and footer.
- Responsive spacing and typography, visible focus indicators, reduced-motion safeguards, CSS/SVG motion and optional IntersectionObserver entrance effects. No added dependencies.
- Footer copyright uses the current year, as originally documented. README structure and Node prerequisites updated.

## Verified in this environment
- The original archive was not modified. All existing public and source logo/favicon assets, site configuration, package manifests/lockfile and SEO metadata were retained (index.html only removes the overflow-hiding body class).
- A normalized text comparison of the original and revised component renderings passed for all ten main sections and the footer. Decorative aria-hidden visuals were excluded. The new illustration repeats existing service names rather than introducing business claims.
- The original 23 link destinations, including both Google Forms, contact links and internal anchors, match in order in the closed-menu render. Open-menu link destinations also match.
- All TS/TSX component modules loaded via TypeScript transpileModule without reported syntax errors in the render harness. This is not a full TypeScript type-check.
- Chromium static layout checks passed at 320, 360, 390, 430, 600, 667 (landscape), 768, 820, 1024, 1280, 1440, 1920 and 2560 CSS px. At those viewports, there was no document-level horizontal overflow, no overflow detected in the selected text/card elements, no missing images or unresolved internal anchors. The hero illustration was visible at each width. The open mobile menu layout was checked at the eight widths below 1024px.

## Limits — production build not yet verified
`npm ci` failed due to DNS/network access to registry.npmjs.org (EAI_AGAIN), so the locked React/Vite/Tailwind dependencies could not be installed. The available offline layout harness transpiled the actual components, rendered them using lightweight React/icon stand-ins, and compiled CSS with locally available Tailwind 4.1.10 instead of the locked 4.3.4. The visual screenshots therefore use fallback fonts and representative icons. Static layout checks are meaningful but do not establish that React hooks, real icon imports, full type-check, the Vite build, external form pages, Safari or real-device interactions work. No external forms were submitted. The project has not been deployed.

## Run before publishing
Use Node 22.12+ (22.x) or a supported newer LTS version. Extract the ZIP, open a terminal in the project directory and run:

```sh
npm ci
npm run build
npm run lint
npm run dev
```

Open the local Vite URL and test: menu toggle, Escape/outside click, keyboard focus, desktop resize, internal anchors, CTA links, both Google Form destinations, email/phone links, browser console, zoom and reduced motion. Check actual Safari/iOS and Android devices if available. Once the build succeeds, deploy to a preview environment before replacing your live website. For Vercel, use the Vite preset, install `npm ci`, build `npm run build`, output `dist`.

If the original locked dependency versions cannot be obtained from npm in your environment, investigate the package availability separately rather than silently changing the dependency stack. Keep the original ZIP as a rollback copy.
