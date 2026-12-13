# Footer — core rules (do not edit)

Source: `src/sections/footer/` (`Footer.tsx`, `Footer.module.css`). Every page (in `src/app/layout.tsx`).

## Structure
- A `footer`, `relative z-1`, rounded on top (`radius-card`), clipped, over its own sky: page colour, the blurred blue glow (`--footer-glow`, `footer-glow-h` tall, `hero-glow-bottom` below, overhanging `hero-glow-x`, `blur-footer-glow`), the dark oval over the top (as in `CardSky`), the `Starfield` fading out towards the bottom (`--hero-fade`). Padding `footer-top` on top, `footer-x` elsewhere; content up to `content`, three parts `footer-parts` apart:
  - The contact and the link columns, `footer-details` apart — side by side on desktop, stacked from tablet down. Contact: the title (`type-h6`) and its line (`type-s`, secondary, at most `footer-intro`), `footer-text` apart; `footer-contact` below, "Contact Us" (`type-s-bold`, secondary) with an arrow (`footer-arrow-icon` in a `footer-arrow` box, `ui-m` apart) over a 1px `white-24` line `footer-underline` below. Columns: three (two on phones), `footer-cols-x` / `footer-cols-y` apart; each a title (`type-m-bold`) and its links (`type-s`, secondary), `footer-text` apart, links `footer-links` apart.
  - The big wordmark across the whole width (`FitText`, the logo font, line height `--hero-wordmark-leading`, `--footer-wordmark`: accent fading out at the bottom).
  - The bottom line (padding `footer-bar` on top): the copyright (`type-s`, secondary) left and the credit right, bottoms aligned; phones stacked, `footer-bar-gap` apart. Credit: "Created by", the author's round photo (`footer-avatar`, thin `text-muted` ring), the name as a white link, `footer-credit` apart.

## Motion
- Links on hover turn white; Contact Us (over its white-24 line) and the author's name also grow an accent line across under them (`--motion-link`, `--ease-spring-link`). Reduce motion: no movement.

## Never
- The author's photo in the credit is part of the design (it ships); every other photo is the buyer's. No values outside `tokens.css`.
