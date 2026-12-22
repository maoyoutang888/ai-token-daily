# Daily Token Show

**AI token deals, tracked daily.** Free tiers, limited-time token offers, price cuts and shutdowns — scanned every morning and published as a static site.

**Live site:** <https://dailytokenshow.com/> · 中文版：<https://dailytokenshow.com/?lang=zh>

## What's on the site

- **Current offers** — live free tiers and quotas by provider, with signup requirements and a direct link to the official entry point
- **Upcoming deadlines** — countdowns for limited-time offers and shutdowns
- **Daily history** — every daily report, newest first: expiring items, new offers, shrinkages/retirements and a suggested action

The interface is bilingual. English is the default; use the **EN / 中文** switch in the header. Your choice is remembered, and `?lang=zh` / `?lang=en` links work for sharing.

## Data sources

- [289847729/free-ai-tokens](https://github.com/289847729/free-ai-tokens) — daily hands-on tracker (expiry checks and debunks)
- [jiuyuan233/wool-gathering](https://github.com/jiuyuan233/wool-gathering) — community deal aggregator
- [KJAI123/free-ai-tokens](https://github.com/KJAI123/free-ai-tokens) — structured dataset

This repository only summarizes public information. It never signs up, claims offers or calls APIs on your behalf. Always confirm details on the vendor page — and check real-name, card and auto-renew terms before claiming. Items marked "Quota unverified" / 「待核实」 are not confirmed by the vendor.

## How it updates

A local scheduled job runs at 9:00 AM Beijing time, writes a new episode into `digest.json` (Chinese and English fields), rebuilds the static site, and publishes changed files to this repository's `main` branch. GitHub Pages serves the site. The page polls `data.json` every 25 seconds and re-renders automatically when a new report lands — no refresh needed.
