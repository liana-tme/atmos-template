# CTA — core rules (do not edit)

Source: `src/sections/cta/` (`Cta.tsx`, `OverviewWindow.tsx`, `Cta.module.css`). Home only, last before the footer.

## Structure
- A `section` with `id="cta"`, `relative z-1`, no background. Padding `section-y` / `section-x`.
- One card, `content` wide: `radius-card`, a 1px `white-6` outline inside, clipped, `CardSky` with the dark oval (`shade`); padding `cta-top` on top and `window-pad` elsewhere; `demo-gap` between:
  - the heading, centred, `cta-heading-gap` apart: tag, title (`type-h2`, at most `cta-title`, balanced) and the white `Button`;
  - the app picture (`OverviewWindow`): `window` wide (phones keep the width, at the left, cropped at the right; tablet & desktop centred), `cta-window-h` tall, `radius-window`, page colour, fading out at its bottom (`--cta-fade`).
- The picture: title bar with the three window dots; the sidebar as in the Demo picture (wordmark, nav with the first item selected on `white-4`, a line, Assistant in `type-xxxs-bold`, Settings muted at the bottom); the main area (padding `window-pad`, bottom `cta-main`): title (`type-xxs`) and line (`type-xxxs`, secondary), then `cta-main` below, two figure cards (`cta-cards` apart; `radius-ui-item`, `white-6` outline, padding `overview-stat`, a line between the two figures: value `type-xxs` with a trend mark or a green grade, label `type-xxxs` secondary), then the chart card (`cta-chart-h` tall, `radius-ui`, `white-6` outline, padding `window-pad`): heading (`type-xxs`, a muted `type-xxxs` line), the 1D / 1M / 1Y buttons (`white-4`, `white-6` outline, `radius-ui-sm`), the muted scale (`cta-axis` wide), the drawing (a faint accent line and area behind, the accent line with its `chart` blue area in front) and the muted months (`cta-months` apart).

## Motion
- Only the card's stars and the button's hover. The picture is still.

## Never
- The picture is not an interface: nothing in it is a link or reacts to hover; it is hidden from screen readers. No screenshot instead of it. No values outside `tokens.css`.
