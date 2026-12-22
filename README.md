# Daily Token Show

**AI token deals, tracked daily.** Free tiers, limited-time token offers, price cuts and shutdowns — scanned every morning and published as a static, bilingual site.

**Live site:** <https://dailytokenshow.com/> · 中文版：<https://dailytokenshow.com/zh/>

## What's on the site

- **Current offers** — live free tiers and quotas by provider, with signup requirements and a direct link to the official entry point
- **Upcoming deadlines** — countdowns for limited-time offers and shutdowns
- **Daily history** — every daily report, newest first, each with its own page: expiring items, new offers, shrinkages/retirements and a suggested action
- **Archive** — <https://dailytokenshow.com/reports/> lists every report
- **How it works** — <https://dailytokenshow.com/methodology/> explains the sources, the "Official / tested" vs "Quota unverified" labels and the limits
- **About / Privacy** — <https://dailytokenshow.com/about/> · <https://dailytokenshow.com/privacy/>

The interface is bilingual. English is the default at `/`; Chinese lives at `/zh/`. Use the **EN / 中文** switch in the header (it keeps you on the same page), and `?lang=zh` / `?lang=en` legacy links redirect to the right path.

All core content is pre-rendered as static HTML (no JS required to read it), with canonical URLs, hreflang (en / zh-CN / x-default), sitemap, RSS, JSON-LD structured data, a 1200×630 social card and a proper 404 page. The SEO framework and maintenance rules are documented in the project.

## Data sources

- [289847729/free-ai-tokens](https://github.com/289847729/free-ai-tokens) — daily hands-on tracker (expiry checks and debunks)
- [jiuyuan233/wool-gathering](https://github.com/jiuyuan233/wool-gathering) — community deal aggregator
- [KJAI123/free-ai-tokens](https://github.com/KJAI123/free-ai-tokens) — structured dataset

This repository only summarizes public information. It never signs up, claims offers or calls APIs on your behalf. Always confirm details on the vendor page — and check real-name, card and auto-renew terms before claiming. Items marked "Quota unverified" / 「待核实」 are not confirmed by the vendor. See the methodology page for details.

## How it updates

A local scheduled job runs at 9:00 AM Beijing time, writes a new episode into `digest.json` (Chinese and English fields), rebuilds the static site (home, archive, report page, sitemap, feeds, structured data), runs automated SEO and front-end checks, and publishes changed files to this repository's `main` branch. GitHub Pages serves the site through Cloudflare. The page checks `data.json` every 25 seconds and reloads automatically when a new report is deployed — no manual refresh needed.

## License / corrections

Corrections are welcome via GitHub issues — include the URL and the date you checked it. Content is provided for personal research only and is not affiliated with any provider mentioned.
