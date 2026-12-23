# Decisions

Short records of the choices that shape this site, newest last. Add one when you change the
stack, hosting or design direction.

## 1. Astro, with React only where the page needs state

_December 2026_

A marketing site is mostly static text that has to load fast and rank well. Astro renders
everything to HTML at build time and ships JavaScript only for "islands" that need it. Here
that is one React component, the example call in the hero, so the page sends very little
JavaScript.

- **Considered:** a React single-page app (Vite). It ships the whole UI as JavaScript, renders
  nothing without it, and needs extra work for SEO and social previews. Next.js static export
  works but brings a server-oriented framework to a static site.
- **Consequences:** sections are `.astro` components. React stays available for interactive
  parts, and the playback logic is a plain reducer tested without a browser.

## 2. GitHub Pages, from a separate public repository

_December 2026_

- **Cost:** GitHub Pages is free for public repositories, with HTTPS and a CDN. It serves any
  static build, which is what Astro produces.
- **Why a separate repository:** the extension's repository is private and proprietary, and
  Pages on a private repository needs a paid plan. The site's code has nothing secret in it, and
  a public repository can be shown to others.
- **Considered:**
  - the existing Linux server with a free DuckDNS name. That adds uptime and maintenance work
    and exposes the server's address, for no gain over a CDN;
  - Cloudflare Pages (`*.pages.dev`). Also free with a nicer host name, but it needs a
    Cloudflare account and an API token in CI. It remains a good option (see README).
- **URL:** `https://dobdub.github.io/callmyagent-website/`. The deploy job reads the URL from
  Pages itself, so a custom domain later is a settings change, not a code change.

## 3. Design: a printed call log, not a SaaS template

_December 2026_

Sites generated with AI tools tend to share a look: purple-to-blue gradients, glowing cards,
glassmorphism and grids of emoji icons. This site avoids that on purpose and borrows from the
product's own idea, a phone call between agents:

- warm paper background, black ink, one signal red, one confirmation green;
- 1px rules, like a call log or ledger;
- hard offset shadows instead of blurred ones;
- IBM Plex Sans and Mono, self-hosted.

The rules that keep it this way are in AGENTS.md, "Design rules".

## 4. Quality gates in CI

_December 2026_

Every pull request runs lint and formatting, `astro check`, unit tests (Vitest), the
production build, and Playwright end-to-end tests on desktop and mobile. The end-to-end tests
include axe accessibility checks in light and dark, a check that every internal link resolves
under the Pages base path, and a check that the page loads nothing from other origins. A push
to `main` deploys only after all of that passes.

## 5. Fewer template habits

_December 2026_

The first version avoided gradients but had picked up other habits of generated pages: a
numbered uppercase label above every heading, big red step numbers, a six-card safety grid,
slogan headings, and the same four-step story told twice. These are gone. Sections now use
whatever layout their content needs, and the copy says each thing once. Palette and type are
unchanged.
