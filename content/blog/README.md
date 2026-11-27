# Blog posts

Each post is one Markdown file in this folder. The file name becomes the URL:
`how-to-improve-website-loading-speed.md` → `/blog/how-to-improve-website-loading-speed`.

## Front matter

```yaml
---
title: "Post title (shown as the H1 and in Google)"
description: "1–2 sentence summary (meta description, ~150 characters)"
date: "2026-11-27"          # first published
updated: "2026-12-10"       # optional: last meaningful update
author: "synapse-team"      # or kavisha-trishan / hasindu-bandara / sandun-kavindu (lib/blog.ts)
category: "Web Development" # used for the filter on /blog
tags: ["seo", "website speed"]
services:                   # links shown under the article
  - label: "Website Development"
    href: "/website-development-sri-lanka"
draft: true                 # true = only visible with `npm run dev`
---
```

Write the article below the front matter in Markdown (`##` headings, lists,
links, tables). Link to relevant pages, e.g. `[our projects](/projects)`.

## Publishing

1. Review the draft locally: `npm run dev` → http://localhost:3000/blog
2. Set `draft: false`, commit and push. The post, the /blog page, the footer
   link and the sitemap entry all appear automatically.
3. Optional: request indexing for the new URL in Google Search Console.

Write original, useful articles. Don't publish prices, statistics or results you can't back up.
