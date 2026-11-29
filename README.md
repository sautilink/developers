# SautiLink Developers

Official public developer portal for SautiLink Corporation.

Production: https://developers.sautilink.com/

## Deployment

Cloudflare Workers serves the prebuilt static site in `public/`. Connect this repository using Workers & Pages → Create application → Import a repository. Select `main`, leave the build command empty, and use `npx wrangler deploy` as the deploy command. Root directory: repository root. Worker name: `sautilink-developers` (matches `wrangler.jsonc`). After deploying, attach `developers.sautilink.com` under the Worker's Settings → Domains & Routes → Add → Custom Domain. Cloudflare manages the DNS record and TLS certificate.

For local preview, run `npx wrangler dev` from the repository root. No database, API keys, or private infrastructure configuration is required.

## Content policy

Public developer documentation only. Do not publish secrets, proprietary font files, private source code, or unapproved API specifications.

Copyright © 2026 SautiLink Corporation. All rights reserved. See LICENSE.

## Search visibility

Run `node scripts/check-seo.mjs` before deploying. After deployment, run `node scripts/notify-indexnow.mjs --dry-run` to inspect the submission and `node scripts/notify-indexnow.mjs --submit` only after the changed URLs are live. It checks production canonicals, robots directives and the public proof file before notifying IndexNow. Submit https://developers.sautilink.com/sitemap.xml in Google Search Console and Bing Webmaster Tools. The portal is English-only; no untranslated hreflang URLs are declared. Do not add fabricated API specifications, dates, ratings, or verification tokens. Search engine inclusion and ranking are not guaranteed.
