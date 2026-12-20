# Aishwarya Elango — Personal Website

An engineering-first personal website and editorial publication built with Astro and TypeScript.

**Live site:** <https://grymoon5.github.io/>

## What the site contains

- Selected software engineering work and clearly labelled prototypes
- Technical writing with stable public article URLs
- Conference talks, interviews and speaking invitations
- Verified SpotMe media coverage
- Recognition records that remain unpublished until fully verified
- Light and dark themes with reduced-motion support

## Technology

- Astro 7 with static output
- TypeScript
- Markdown/MDX content collections
- Tailwind CSS 4 tooling with a custom semantic CSS system
- GitHub Actions and GitHub Pages
- RSS and sitemap generation

No server runtime, analytics service, booking platform or content-management service is required.

## Local development

Install Node.js 24 or later, then run:

```bash
npm ci
npm run dev
```

Production validation:

```bash
npm run check
```

`npm run check` builds the static site and validates protected routes, internal references, metadata, alt attributes, publication gates and core colour contrast.

## Content structure

```text
src/content/
  blog/          Existing articles; filenames determine public article IDs
  projects/      Production work, prototypes and work in progress
  talks/         Talks, workshops, panels, interviews and mentoring
  media/         SpotMe and other media coverage
  recognition/   Awards, finalist records and nominations
```

Do not rename existing blog files without a migration plan: their generated IDs are part of public `/blog/...` URLs.

See [CONTENT_GUIDE.md](CONTENT_GUIDE.md) for schemas, evidence rules and asset replacement instructions. See [docs/WEBSITE_REVAMP_SPEC.md](docs/WEBSITE_REVAMP_SPEC.md) for the approved design and implementation specification.

## Routes and deployment

Protected public routes are recorded in [docs/ROUTE_BASELINE.md](docs/ROUTE_BASELINE.md).

Pull requests run `.github/workflows/validate.yml`. Pushes to `main` run the GitHub Pages deployment workflow. Changes must be reviewed before they are merged or deployed.

## Author

**Aishwarya Elango**

- <https://github.com/grymoon5>
- <https://www.linkedin.com/in/aishwarya-elango/>
