# Working on the CallMyAgent website

The marketing site for **CallMyAgent**, a VS Code extension that puts two developers' coding
agents on a call to agree on an API contract. Astro (static output) with two React islands,
TypeScript strict, deployed to GitHub Pages by CI.

Read [docs/decisions.md](docs/decisions.md) before changing the stack, hosting or design
direction.

## Commands

| Command                       | What it does                                                                                                                                         |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`                    | Dev server on http://localhost:4321/callmyagent-website/ (in an agent session use `pnpm astro dev --background`; stop it with `pnpm astro dev stop`) |
| `pnpm check`                  | Everything CI runs: lint + formatting, `astro check`, unit tests, build, end-to-end tests                                                            |
| `pnpm format`                 | Prettier, including `.astro` files                                                                                                                   |
| `pnpm test` / `pnpm test:e2e` | Vitest (jsdom) / Playwright against the production build                                                                                             |
| `pnpm og`                     | Re-render `public/og.png` from `scripts/og-card.html`                                                                                                |

End-to-end tests need Chromium once: `pnpm exec playwright install chromium`.

Run `pnpm check` before you call a change done. Look at visual changes in light and dark, and at
phone width.

## Layout

```
src/
  config/site.ts         product facts, release status, nav. Flip release.marketplaceUrl on launch
  data/                  copy that is data: the demo call, the contract diff, the FAQ
  styles/tokens.css      every colour, size and font. The only place raw values live
  styles/global.css      reset, base typography, .wrap / .label / .button helpers
  layouts/BaseLayout     <head> (SEO, Open Graph), header, footer
  components/            one .astro file per page section, in page order in pages/index.astro
  components/CallDemo/   the React island: pure playback reducer + component + tests
  components/AlphaForm/  the sign-up form island; posts to Web3Forms (key in config/site.ts)
  pages/                 index, 404, robots.txt
tests/e2e/               Playwright: smoke, accessibility (axe), links, no third-party requests
scripts/                 og image rendering
```

## Design rules

The site should look like a printed call log, not a SaaS template. These keep it that way:

- **No gradients, glows, blur, glassmorphism or drop shadows with blur.** Depth comes from 1px
  rules. The hard offset shadow is for the hero's call panel and primary buttons only.
- **Colours only through tokens** in `src/styles/tokens.css`: paper, surface, ink, ink-muted,
  rule, signal (red) and ok (green). One accent colour; don't add a second.
- **Two type families:** IBM Plex Sans for reading, IBM Plex Mono for labels, data and
  anything that looks like UI. Self-hosted through Fontsource; never load fonts or anything
  else from a CDN (an end-to-end test fails if the page requests another origin).
- **No emoji, icon grids or card grids.** Use typography and rules.
- **No template furniture:** no small uppercase label above each heading, no numbered sections,
  no colored stripe down the side of a box, no one phrase of a heading in the accent color.
  Number things only when the order matters.
- **Let the content pick the layout.** Two sections in a row shouldn't share a layout by default.
- **Dark mode** comes from the tokens alone. If a component needs a dark-mode override, the
  token set is missing something: fix it there.
- **Motion** is small and always has a `prefers-reduced-motion` fallback.
- **Accessibility is tested:** axe runs in light and dark, on desktop and mobile. Scrollable
  regions need `tabindex="0"`; interactive things need visible focus.

## Keeping the copy true

Every product claim on the site must be true of the extension as built.

- The source of truth is the extension's repository (private: `DobDub/callmyagent`, usually
  cloned at `../callmyagent`): its `README.md`, `packages/vscode-extension/README.md`,
  `docs/security.md` and `docs/privacy.md`.
- Don't invent features, numbers, pricing, testimonials or user counts.
- Don't link to the extension's repository: it is private.
- Write the way you'd explain it to a colleague. Avoid slogan headings, "X, not Y" contrasts, and
  lists of three for rhythm. Say each thing once on the page.
- Say what doesn't work or isn't guaranteed. It makes the rest believable.
- Write plainly: short sentences, concrete nouns, no "supercharge", "seamless", "unlock" or
  "revolutionize".

## Conventions

- Pages and sections are `.astro` components with scoped `<style>`. Use React only for parts
  that need client state, and keep their logic in plain, unit-tested functions.
- Internal URLs go through `withBase()` (`src/lib/paths.ts`): the site is served from
  `/callmyagent-website/` on GitHub Pages.
- Content that changes more often than layout (FAQ, demo script) lives in `src/data/` as typed
  TypeScript.
- Tests never post to Web3Forms: intercept the request. A real post emails the owner.
- Work on a branch, open a pull request, and let CI pass before merging. Merging to `main`
  deploys.

## Astro documentation

Full docs: https://docs.astro.build. Relevant guides:
[routing](https://docs.astro.build/en/guides/routing/),
[components](https://docs.astro.build/en/basics/astro-components/),
[framework components](https://docs.astro.build/en/guides/framework-components/),
[content collections](https://docs.astro.build/en/guides/content-collections/),
[styling](https://docs.astro.build/en/guides/styling/).
