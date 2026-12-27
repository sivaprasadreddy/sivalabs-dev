# Repository Guidelines

## Project Structure & Module Organization

- This repository contains the Hugo source for `sivalabs.dev`. Site configuration is in `hugo.toml`.
- Page content lives in `content/`: home page services and profile text are in `content/_index.html` (rendered by `layouts/index.html`), the course index is `content/courses/_index.html`, contact is `content/contact.html`, and course detail pages live in `content/courses/`.
- Course cards are generated from each course's front matter (`weight`, `level`, `icon`, `tags`, `brief`, `description`); tag colors are in `data/tagcolors.toml`.
- Shared templates live in `layouts/`, including `layouts/_default/baseof.html` and `layouts/partials/nav.html`. - Static assets live in `static/` and are copied to the generated site root. Do not edit `public/`; it is generated output.

## Build, Test, and Development Commands

There is no package manager required. Preview the Hugo site locally with:

```bash
hugo server
```

Use `hugo server --disableFastRender` when changing templates or shared CSS and you want full rebuilds during preview.

Build the production static output into `public/` with:

```bash
hugo --cleanDestinationDir
```

Because pages use CDN-hosted Bootstrap, Google Fonts, and Font Awesome, test with network access when checking final appearance.

## Coding Style & Naming Conventions

Use 4-space indentation in HTML, CSS, JavaScript, and Hugo templates. Keep HTML semantic and Bootstrap-based; prefer existing custom class patterns such as `navbar-dark-custom`, `course-card`, `module-badge`, and `sidebar-card`. Use lowercase, hyphenated filenames for new pages, for example `content/courses/new-course-name.html`. Put shared styling in `static/css/site.css`; avoid page-local styles unless they are truly one-off. Course pages can set `accent` and `accentRgb` in front matter to drive theme colors.

## Testing Guidelines

No automated tests are present. Run `hugo --cleanDestinationDir` before handoff to verify templates and content compile. Manually check desktop and mobile widths, navbar collapse behavior, external links, favicon references, course page accordions, topic badges, and the Course Details sidebar.

