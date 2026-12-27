# Claimed Cloudflare Pages Subdomains

All redirect subdomains below are hosted on Cloudflare Pages as lightweight 301 edge redirects to the canonical Showcase site: **https://portfoliobuilders.pages.dev/**.

## Deployment Summary

- **Primary Showcase:** `https://portfoliobuilders.pages.dev/` (Git-connected production app)
- **Claimed Redirect Subdomains:** `36` (`37 / 100` Cloudflare Pages project slots used; `63` slots free for future template shards and tools)
- **Redirect Bundle (gitignored at `_cf_out/redirect-stub/`):** `3` files per project:
  1. `_redirects`: `/* https://portfoliobuilders.pages.dev/:splat 301` (instant edge HTTP 301 redirect preserving paths)
  2. `_headers`: `X-Robots-Tag: noindex, nofollow` and `Cache-Control: public, max-age=3600` (prevents duplicate-content indexing)
  3. `index.html`: Minimal fallback page with `rel="canonical"`, `<meta http-equiv="refresh">`, and a direct link to `https://portfoliobuilders.pages.dev/`
- **Indexed Portfolio Builder Catalog Assets:** `957` templates across `18` industries, `7,357` Effects Shelf UI components, `12` multi-stack component packs (`276` modules), `7` browser dev tools, and `2` plugins (`plugins/unslopme/` and `plugins/portfolio-upscaler/`).

## Action & Build Keywords (4)

| Project | Claimed Subdomain | Redirect Target | Files Deployed | Verified Status |
| --- | --- | --- | --- | --- |
| `buildportfolio` | https://buildportfolio.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `makeportfolio` | https://makeportfolio.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `getportfolio` | https://getportfolio.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `shipportfolio` | https://shipportfolio.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |

## Stack & Component Keywords (5)

| Project | Claimed Subdomain | Redirect Target | Files Deployed | Verified Status |
| --- | --- | --- | --- | --- |
| `effectsshelf` | https://effectsshelf.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `reactportfolios` | https://reactportfolios.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `vueportfolios` | https://vueportfolios.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `nextportfolios` | https://nextportfolios.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `htmlportfolios` | https://htmlportfolios.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |

## Discovery, Free & Live Keywords (7)

| Project | Claimed Subdomain | Redirect Target | Files Deployed | Verified Status |
| --- | --- | --- | --- | --- |
| `freeportfolio` | https://freeportfolio.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `freeportfolios` | https://freeportfolios.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `liveportfolio` | https://liveportfolio.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `liveportfolios` | https://liveportfolios.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `openportfolios` | https://openportfolios.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `bestportfolios` | https://bestportfolios.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `devportfolios` | https://devportfolios.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |

## Short Folio Brand Subdomains (12)

| Project | Claimed Subdomain | Redirect Target | Files Deployed | Verified Status |
| --- | --- | --- | --- | --- |
| `foliobuilders` | https://foliobuilders.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `foliobuilder` | https://foliobuilder.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `foliokit` | https://foliokit.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `foliolabs` | https://foliolabs.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | Deployed (DNS active, edge propagating) |
| `foliostack` | https://foliostack.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `foliodesign` | https://foliodesign.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `foliodev` | https://foliodev.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `foliocode` | https://foliocode.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `folioui` | https://folioui.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | Deployed (DNS active, edge propagating) |
| `foliobase` | https://foliobase.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `foliogrid` | https://foliogrid.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `folioworks` | https://folioworks.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |

## Portfolio Directory Keywords (8)

| Project | Claimed Subdomain | Redirect Target | Files Deployed | Verified Status |
| --- | --- | --- | --- | --- |
| `portfoliotemplates` | https://portfoliotemplates.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `portfoliokit` | https://portfoliokit.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `portfoliolibrary` | https://portfoliolibrary.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `portfoliogallery` | https://portfoliogallery.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `portfoliocomponents` | https://portfoliocomponents.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `portfoliolabs` | https://portfoliolabs.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `portfoliostack` | https://portfoliostack.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |
| `portfoliotools` | https://portfoliotools.pages.dev/ | https://portfoliobuilders.pages.dev/ | 3 | HTTP 301 |

## Repurposing Note

Any of these projects (for example `portfoliotemplates`, `effectsshelf`, or `htmlportfolios`) can later be repurposed into an active static hosting shard (`cloudflare-static-01`) simply by deploying static assets to that project name without consuming another slot.
