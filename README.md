# CallMyAgent website

The marketing site for [CallMyAgent](https://dobdub.github.io/callmyagent-website/), a VS Code
extension that puts two developers' coding agents on a call to agree on an API contract.

**Live:** https://dobdub.github.io/callmyagent-website/

Built with [Astro](https://astro.build), React and TypeScript. Tested with Vitest, Playwright
and axe. Deployed to GitHub Pages by GitHub Actions.

## Highlights

- **Static first.** Every page is HTML at build time. The only client-side JavaScript is
  two React islands, the example call and the sign-up form, and both still work without it.
- **Accessible.** axe checks run in light and dark mode, on desktop and mobile, in CI. The demo
  respects `prefers-reduced-motion`.
- **Private by default.** No cookies, no analytics, and nothing loaded from other origins
  (fonts are self-hosted). A test enforces it. The alpha sign-up form posts to Web3Forms, only when
  someone submits it.
- **A design system in tokens.** Colour, type and spacing live in one file, and dark mode comes
  from the tokens alone.

## Develop

Needs Node 24 or later and pnpm (the version is pinned in `package.json`).

```sh
pnpm install
pnpm dev            # http://localhost:4321/callmyagent-website/
pnpm check          # lint, typecheck, unit tests, build, end-to-end tests
```

End-to-end tests need Chromium once: `pnpm exec playwright install chromium`.

See [AGENTS.md](AGENTS.md) for the layout, the design rules and how to keep the copy accurate,
and [docs/decisions.md](docs/decisions.md) for why things are the way they are.

## Deploy

Merging to `main` deploys: the `deploy` job in `.github/workflows/ci.yml` builds the site and
publishes it to GitHub Pages after every check passes.

### When the extension is released

Set `release.marketplaceUrl` in `src/config/site.ts`. The hero and the install section switch
to an install button, and the alpha sign-up form goes away.

### Using a custom domain later

1. Add the domain under **Settings → Pages → Custom domain**, and create the DNS record GitHub
   shows.
2. Nothing else: the deploy job reads the URL and base path from Pages.

For local builds and tests, `SITE_URL` and `BASE_PATH` override the defaults in
`astro.config.mjs`.

### Cloudflare Pages instead (optional, free)

For a `callmyagent.pages.dev` host name: create a Cloudflare Pages project with build command
`pnpm build`, output directory `dist`, and environment variables
`SITE_URL=https://callmyagent.pages.dev` and `BASE_PATH=/`.
