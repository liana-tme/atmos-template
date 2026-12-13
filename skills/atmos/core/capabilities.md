# Capabilities — core rules (do not edit)

Source: `src/sections/capabilities/` (`Capabilities.tsx`, `AppPicture.tsx`). Home only, right after Features.

## Structure
- A `section` with `id="capabilities"`, `relative z-1`, no background. Padding `section-y` / `section-x`; inside, a column `content` wide, centred, `demo-gap` apart.
- Heading: the same centred heading as Demo (`demo-heading`, `demo-heading-gap`, title `type-h2` at most `demo-title`, balanced; subtitle `type-s` `text-text-secondary` at most `demo-subtitle`, balanced).
- Then, `caps-content` apart:
  - The card: full width, `radius-card`, a 1px `white-4` outline inside, clipped, padding `caps-card`, `CardSky` with the dark oval (`shade`), the app picture centred (phones: at the left, cropped at the right).
  - The band: `radius-card`, a 1px `white-8` outline inside, padding `caps-band`, capabilities `caps-band-gap` apart — desktop four in a row, tablet the first three in a row (the fourth is hidden), phone all stacked and centred. A capability (at most `caps-item`, centred): `caps-item-icon` accent icon, `caps-item-gap`, then the name (`type-s-bold`) and its line (`type-xs`, `text-text-secondary`), `caps-item-text` apart, each at most `caps-item-line`, balanced.
- The app picture (`AppPicture`): `caps-app` wide on phones, full width up to `caps-app-max` from tablet up, `caps-app-h` tall, `radius-window`, page colour, `--window-fade` and `--caps-fade` over its last `caps-fade`. All lines `white-4`.
  - Title bar (`window-bar`) with the three window dots.
  - Sidebar (`caps-sidebar`, padding and gaps `window-pad`): the wordmark (`type-logo-sm`), a line, three striped blocks (`--hatch` on the page colour, `radius-caps-block`, `caps-side-1`, `caps-side-2`, the rest), `ui-m` apart.
  - Main area (padding `caps-main`, bottom `caps-main-bottom`): the `WordWall` in a thin frame (`radius-caps-block`, padding `caps-wall-frame`). Desktop: the frame sits at the bottom left (`caps-wall-left`, `caps-wall-bottom`, `caps-wall-share` wide up to `caps-wall`, `caps-wall-h` tall) partly under a small window at the right (`caps-panel` × `caps-panel-h`, `caps-panel-right` from the right, `radius-ui`: dots and a muted "+", two striped blocks `caps-panel-block`, `caps-panel-block-2`). Tablet & phone: no small window; the wall fills the area.

## Motion
- Only the card's stars and the word wall (see `WordWall` in `components.md`). Nothing else moves.

## Never
- The picture is not an interface: nothing in it is a link or reacts to hover; it is hidden from screen readers. No screenshot or video instead of it. No values outside `tokens.css`.
