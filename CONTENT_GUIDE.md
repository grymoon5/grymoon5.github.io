# Content and Asset Guide

All public claims must be supplied or verified. Use `draft: true` whenever evidence, status, dates or official wording are incomplete.

## Articles

Create Markdown or MDX files in `src/content/blog/`.

```yaml
---
title: Article title
description: Concise archive and metadata description.
pubDate: 2026-11-18
updatedDate: 2026-11-18 # optional
category: case-studies # case-studies | build-in-public | career
tags:
  - software-engineering
featured: false
draft: true
coverImage: /images/articles/example/cover.webp
coverAlt: Meaningful description of the cover
---
```

Existing article filenames determine their public IDs. Do not rename them casually.

## Projects

Create records in `src/content/projects/`. Status must be one of `production`, `prototype`, `in-progress` or `archived`.

Published production work requires at least one `evidenceLinks` entry. Prototypes may omit outcomes and must not be described as deployed products.

```yaml
---
title: Project title
summary: One-sentence archive summary.
status: prototype
role: Your role
problem: The real problem being explored.
contribution: Work personally completed.
technologies: []
evidenceLinks: []
cover:
  src: /images/projects/project-slug/cover.webp
  alt: Project screenshot description
  placeholder: true
  aspectRatio: 16/10
order: 10
featured: false
draft: true
---
```

## Talks

Create records in `src/content/talks/`. Recording, slides and event links are optional and are hidden when absent.

Audience size requires an `audienceEvidence` URL. Never estimate it.

```yaml
---
title: Talk title
event: Event name
date: 2026-11-18 # optional until verified
year: 2026
format: conference # conference | workshop | panel | interview | mentorship
description: What the session covers.
recordingUrl: https://example.com/verified-recording
featured: false
order: 10
draft: true
---
```

## Media

Media records live in `src/content/media/`. One story may have multiple source or republication links; do not create duplicate records for the same coverage.

```yaml
---
title: Coverage title
outlet: Publication
publicationDate: 2026-11-18
description: Why the coverage is relevant.
label: SpotMe
sourceLinks:
  - label: Primary source
    url: https://example.com/article
featured: false
draft: true
---
```

## Recognition

Recognition records live in `src/content/recognition/`. The result must explicitly be `winner`, `finalist`, `shortlisted` or `nominee`.

Published records require an official verification URL and `officialNameVerified: true`.

## Placeholder and asset replacement

Placeholders are deliberate and must remain labelled until approved assets are available. Never replace them with stock or AI-generated imagery.

Suggested paths:

```text
public/images/portrait/aishwarya-primary.webp
public/images/projects/<slug>/cover.webp
public/images/projects/<slug>/architecture.png
public/images/speaking/<slug>/stage.webp
public/images/speaking/<slug>/video.webp
public/images/media/<slug>/preview.webp
public/images/recognition/<slug>/certificate.webp
```

When replacing a placeholder:

1. Add an optimised image at the structured record's existing path.
2. Write specific alt text describing meaningful content.
3. Change `placeholder: true` to `placeholder: false`.
4. Preserve the documented aspect ratio where practical.
5. Run `npm run check` before review.

## Publication checklist

- Claims and personal contribution are accurate.
- Production, prototype and in-progress status are explicit.
- Dates, audience sizes, outcomes and award results are verified.
- External links work and point to the intended source.
- Images have meaningful alt text and appropriate dimensions.
- `draft` is changed to `false` only after review.
- `npm run check` passes.
