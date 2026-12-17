# Design Audit and Credibility Refinement: w0038-fieldwork-learning

## 1. Scope

This audit reviews the shipped visual system for the Tutoring co-op site against real-world sector expectations. The 3D renders are treated as placeholder illustrations that clients will replace with real photography, so every image slot must remain neutral, photo-ready, and independent of decorative frame styling.

## 2. Credibility Findings

- Ruled workbook background, washi tape, sticky notes, Caveat handwriting, highlighter marks, and offset shadows made a parent-facing tutoring service feel like classroom craft.
- Playful palette and handwritten accents reduced perceived academic credibility and distracted from tutor, subject, and pricing information.
- Workbook figure and sticky notes were tightly coupled to decorative CSS, making real tutor and classroom photos awkward to introduce.

## 3. Revised Art Direction

Trustworthy education brand: forest green, warm paper, soft sage, Source Serif 4, Plus Jakarta Sans, clean white cards, hairline rules, 6px controls and neutral photo panels.

## 4. Changes Applied

- Removed all handwriting, ruled-paper lines, tapes, sticky notes, highlighter marks, rotations, and offset shadows.
- Rebuilt hero, steps, subject cards, tutor profiles, testimonials, plan builder, and articles with serif editorial headings, clean cards, and calm spacing.
- Replaced playful subject and tutor chips with restrained tag pills and neutral monogram tiles ready to swap for real portraits.
- Updated subject guidance copy to a calmer, parent-trust tone.

## 5. Photo-Ready Image Contract

All hero, card, journal, and detail image containers use restrained neutral gradients, consistent border radii, and `object-fit: contain` presentation. Replacing a Three.js PNG with real photography only requires updating the image file and, where appropriate, switching the object-fit treatment to `cover`.

## 6. Verification

- Playwright functional, accessibility, and responsive suite passes 10/10.
- Evidence package recaptured at revision 2 with fresh screenshots across desktop and mobile states.
