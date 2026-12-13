# Legal pages — core rules (do not edit)

Source: `src/app/legal/[slug]/page.tsx`, `src/sections/legal/` (`Legal.tsx`, `Legal.module.css`, `content.ts`, one file per page in `pages/`). Address: `/legal/<slug>`; unknown addresses show the 404 page.

## Structure
- One section, padding `legal-top` / `legal-bottom`, `section-x` at the sides, over `PageSky` (no oval).
- One left-aligned text column (`article`, up to `legal-content`, centred), three parts `legal-parts` apart:
  - the heading: the version (`type-s`, accent), a `legal-dot` dot (`text-placeholder`) and the date (`type-s`, secondary), `legal-meta` apart; `legal-heading` below, the title (`type-h1`, h1, up to `legal-title`);
  - a 1px line (`white-20`);
  - the text: the intro (`type-h6`), then `legal-intro` lower the sections — each a title (`type-h5`, h2; `legal-section` above all but the first) followed by paragraphs (`type-m`, `legal-paragraph` above) and bullet lists (`type-m`, `legal-list` above, items touching, text `legal-bullet` in, a bullet at the left edge). Links underlined, Medium.

## Motion
- None besides the stars.

## Never
- No values outside `tokens.css`. No rich-text HTML in the content files: paragraphs, lists and links only.
