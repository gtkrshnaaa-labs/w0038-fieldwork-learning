# Product Requirements Document: Fieldwork Learning

- Repository: `w0038-fieldwork-learning`
- Sector: Education and tutoring
- Concept: Tutoring co-op with stage-filtered subjects, tutor profiles, a learning plan builder, and parent notes
- Owner: gtkrshnaaa
- Status: Implemented (v1)
- Design direction: Trustworthy education brand with forest green, warm paper, soft sage, Source Serif 4, and Plus Jakarta Sans

## 1. Product Summary
Fieldwork Learning is a design stock tutoring co-op site. It presents six subjects filterable by school stage, four tutor profiles, three parent-facing notes, and a learning plan builder that estimates a monthly fee and saves a plan request.

## 2. Goals
- Help parents find subjects by stage with filter chips, clear descriptions, and session formats.
- Introduce tutors with subjects, stages, approach, and availability.
- Let families build a learning plan with subject, year, format, session count, and goals, with a live monthly estimate and saved confirmation.
- Deliver a warm, hand-made workbook identity that feels human and trustworthy rather than corporate.

## 3. Non-Goals
- No user accounts, payment processing, or backend service in v1.
- No third-party booking, CRM, or analytics integrations.

## 4. Target Audience
Parents and carers of school-age learners who want steady, personal tutoring without a call-centre agency.

## 5. Brand and Visual Direction
A calm, photography-first tutoring system with clean cards, hairline rules, soft ambient shadows, 6px controls, and editorial serif headings. Neutral image panels replace the ruled workbook, handwriting, sticky notes, and highlighter treatment, while keeping image slots ready for real tutor and classroom photography. This repository ships a bespoke `src/styles/site.css` with no shared template stylesheet.

## 6. Routes and Information Architecture
| Route | Purpose |
| --- | --- |
| `index.html` | Home with workbook hero, stats band, session steps, subject preview, tutor strip, parent sticky notes, notes teaser, and CTA |
| `pages/subjects.html` | Six subject cards with stage filter chips and result count |
| `pages/tutors.html` | Four tutor profiles, co-op principles, and contact details |
| `pages/plan.html` | Learning plan builder with live monthly estimate and saved confirmation |
| `pages/notes.html` | Notes index with three parent-focused articles |
| `pages/notes/<slug>.html` | Three notes with prose, pull quote, and related card |

## 7. Key Interactions
- Subject cards filterable by Primary, Middle, Secondary, and Exams with live result count.
- Learning plan builder with subject, year, format, sessions per month, goals, live monthly estimate, validation, and localStorage persistence.
- URL subject preset support from subject cards into the plan builder.
- Four tutor profiles with subjects, stages, approach tags, and availability.
- Three parent notes with pull quotes and related links.
- Six Three.js school still-life renders used across hero, subjects, plan, and notes.

## 8. Technical Constraints
- Static HTML, bespoke CSS, and classic deferred JavaScript.
- Works from `file://` and from an unprivileged nginx container with dynamic 50% host resource caps.
- Pinned dependencies: `@axe-core/playwright` 4.14.1, `@playwright/test` 1.65.2, `three` 0.187.0.
- Local state is stored in localStorage with a site-specific key prefix.

## 9. Accessibility and Performance
- Semantic landmarks, skip link, visible focus rings, keyboard-operable controls, live status regions, and zero automated axe violations.
- Bespoke Three.js scene renders are screenshotted through headless Chromium and optimized to 720px PNG assets.

## 10. Implementation Status
All routes, interaction models, Three.js visuals, automated tests, and sealed verification evidence are implemented in v1. Verification package: `tests/verifications/tasks/task-002-fieldwork-learning/VERIFICATION.md`.
