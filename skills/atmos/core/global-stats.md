# Global Stats — core rules (do not edit)

Source: `src/sections/global-stats/GlobalStats.tsx` and `src/components/Globe/`. Home only, right after Capabilities.

## Structure
- A `section` with `id="global-stats"`, `relative z-1`, no background. Padding `section-y` / `section-x`; inside, a column `content` wide, centred, `stats-content` apart (on every width).
- Heading: the same centred heading as Demo (`demo-heading`, `demo-heading-gap`, title `type-h2` at most `demo-title`, balanced; subtitle `type-s` `text-text-secondary` at most `demo-subtitle`, balanced).
- Then, `stats-bottom` apart:
  - Desktop & tablet: four equal columns `stats-gap` apart — the left figures, the `Globe` across the middle two (its box keeps `aspect-globe`), the right figures. Figures sit centred top to bottom, `stats-column` apart.
  - Phone: the left figures, then the globe, `stats-phone` apart. The right figures are hidden.
  - A figure (centred): the value (`type-h5` on desktop, `type-h6` on tablet and phone), `stat` below it the label (`type-s`, `text-text-muted`), each at most `stat-text`, balanced.
  - Under it, centred and `stats-bottom` apart: the `PulseDot` and the live words (`type-s-bold`, `stats-live` apart), then the `Clock` with the date (`type-clock-lg`).

## Motion
- Only the globe turns (see `Globe` in `components.md`), the live dot pulses and the clock ticks.

## Never
- No 3D library, video or picture instead of the globe. No values outside `tokens.css`.
