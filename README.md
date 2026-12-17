# Fieldwork Learning

Built and maintained by [gtkrshnaaa](https://github.com/gtkrshnaaa).

Design stock tutoring co-op site with stage-filtered subject cards, tutor profiles, a learning plan builder with monthly estimate, and parent notes.

The product requirements live in [docs/prd.md](docs/prd.md). The site renders directly from `file://` with no build step and ships with an unprivileged nginx container and Playwright coverage.

## Design Direction

Trustworthy education brand with forest green, warm paper, soft sage, Source Serif 4, and Plus Jakarta Sans. A calm, photography-first tutoring system with clean cards, hairline rules, soft ambient shadows, 6px controls, and editorial serif headings. Neutral image panels replace the ruled workbook, handwriting, sticky notes, and highlighter treatment, while keeping image slots ready for real tutor and classroom photography.

## Features

- Subject cards filterable by Primary, Middle, Secondary, and Exams with live result count.
- Learning plan builder with subject, year, format, sessions per month, goals, live monthly estimate, validation, and localStorage persistence.
- URL subject preset support from subject cards into the plan builder.
- Four tutor profiles with subjects, stages, approach tags, and availability.
- Three parent notes with pull quotes and related links.
- Six Three.js school still-life renders used across hero, subjects, plan, and notes.

- Bespoke Three.js scene renders captured through headless Chromium and optimized to 720px PNGs.
- Accessibility: skip link, keyboard focus states, live status regions, and automated axe checks.

## Pages

| Route | Purpose |
| --- | --- |
| `index.html` | Home with workbook hero, stats band, session steps, subject preview, tutor strip, parent sticky notes, notes teaser, and CTA |
| `pages/subjects.html` | Six subject cards with stage filter chips and result count |
| `pages/tutors.html` | Four tutor profiles, co-op principles, and contact details |
| `pages/plan.html` | Learning plan builder with live monthly estimate and saved confirmation |
| `pages/notes.html` | Notes index with three parent-focused articles |
| `pages/notes/<slug>.html` | Three notes with prose, pull quote, and related card |

## Local Preview

Open `index.html` directly in a browser, or serve over HTTP:

```bash
python3 -m http.server 4347 --bind 127.0.0.1
```

## Container Deployment

```bash
./scripts/sh/deploy.sh
```

Published on `http://127.0.0.1:4347` by default. Override with `HOST_PORT=4447 ./scripts/sh/deploy.sh`. Other commands: `./scripts/sh/redeploy.sh` and `./scripts/sh/teardown.sh`.

## Automated Tests

```bash
npm ci --ignore-scripts --no-audit --no-fund
npx playwright install chromium
npx playwright test --config tests/playwright.config.js
```

## Three.js Visual Renders

```bash
npm run render:visuals
```

The renderer is at `scripts/tools/render-visuals.js` with scene builders in `scripts/tools/renderer.js`. Visual metadata lives in `src/data/visuals.data.js`.

## Architecture

```text
w0038-fieldwork-learning/
├── index.html
├── pages/
├── assets/images/visuals/
├── src/
│   ├── styles/site.css
│   ├── data/visuals.data.js
│   └── main.js
├── scripts/sh/, scripts/tools/
├── docker/
├── tests/
├── docs/prd.md
├── tasks/
├── package.json, package-lock.json
├── LICENSE
└── README.md
```
