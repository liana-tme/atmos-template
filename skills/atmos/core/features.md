# Features — core rules (do not edit)

Source: `src/sections/features/` (`Features.tsx`, `OverviewPicture.tsx`, `TeamPicture.tsx`, `AlertsPicture.tsx`). Home only, right after Demo.

## Structure
- A `section` with `id="features"`, `relative z-1`, no background (the hero's sky shows through). Padding `section-y` / `section-x`; inside, a column `content` wide, the three blocks `features-blocks` apart.
- A block: the text column and the card, `feature-gap` apart.
  - Desktop: side by side, sharing the row equally; the card keeps `--aspect-feature-card`; the second block puts its card first. The text column is as tall as the card: heading group at its top, items at its bottom.
  - Tablet & phone: text above the card (in every block). The card is `feature-card` tall on tablets, as tall as its picture on phones.
- Text column (`feature-text` between heading and items, `feature-text-bottom` under them): `Tag`; the title `h3` in `type-h3` (at most `feature-title`, balanced); subtitle `type-s` `text-text-secondary` (at most `feature-subtitle`, balanced); `feature-heading` apart.
- Items (`feature-items` apart): the icon box (`feature-icon-w` × `feature-icon-h`, `radius-ui`, 1px `white-8` outline, frosted `blur-feature-icon`, a `feature-icon` icon in `accent`), then the name (`type-s`) and its line (`type-xs`, `text-text-secondary`), `feature-item-text` apart.
- The card: `radius-card`, 1px `white-6` outline inside, clipped, `CardSky` with `grain`, padding `feature-card-pad`; the picture centred. The team picture has no bottom padding from tablet up; the alerts picture stands on the card's bottom edge.

## The pictures (drawings built from text, not interfaces)
- **Overview:** a window (`overview` wide at most, `radius-window`, page colour, `window-bar` title bar with three dots); a title (`type-xs`) and line (`type-xxs`, muted); two figure cards (`radius-ui-item`, `white-8` outline, a line between the two figures); a striped strip (`--hatch`, `white-5` outline). A figure: value `type-xs-bold` with a mark — rising (`error`), rising slowly (`warning`), done (`success`) — or a green grade (`type-xxxs-bold`), label `type-xxxs` muted. Fades out (`--overview-fade`).
- **Team:** a card (`team` wide, `radius-window`, page colour): title and link; a dashed profile row (round photo `team-avatar`, name, role, a `+` box on `accent-bg`); two detail rows with round icon wells. Over it a pop-up menu (`menu` wide, `menu-top` / `menu-right`, page colour, `white-6` outline, `shadow-menu`): the item under the accent pointer has an accent icon and white text, the others are muted. Fades out (`--team-fade`).
- **Alerts:** "24/7" (`type-s` muted) over the word in `type-h2`, with the top of a phone rising over it (`phone-h` tall, `phone-edge` `white-6` frame on three sides, top corners `radius-phone`). Inside: the alert (`white-4`, `radius-notice`; icon, title, cross; text `type-xs` secondary with a part in `accent`), then the timeline ticks (`tick` thick, `ticks` apart, heights `tick-1`…`tick-6` rising to the middle one in `accent`, the rest `text-placeholder`) over the live `Clock` (time only, `type-s-bold`, accent). Fades out (`--alerts-fade`).

## Motion (live loops)
- Besides the cards' stars and the ticking clock, each picture has one quiet loop. They run only while the picture is on screen and the tab is open (`useLive` / `useLoop` in `src/lib/live.ts`, one shared observer); with reduce motion everything stands still. Times and sizes: the `--motion-*` features tokens.
  - Overview: figures with `readings` take turns rolling up to their next reading (`--motion-figures`, `--motion-roll`); the stripes slide sideways one stripe per `--motion-hatch`.
  - Team: the pointer glides down the menu and back up, one item per `--motion-menu-step` (`--motion-cursor`), clicks (presses to `--cursor-press`, rays flash; `--motion-click`); the item under it lights up as it arrives.
  - Alerts: the alert slides in from `notice-drop` above, stays and slides away, once per `--motion-notice`; a wave runs across the ticks (`--motion-ticks`, `--motion-tick-step`, `--tick-rise`), turning each white for a moment (the middle one stays accent).
- Never add loops that run off screen, use a JS animation library, or make the loops faster or busier.

## Never
- Nothing in the pictures is a link, a button or reacts to hover; they are hidden from screen readers. No screenshots instead of them. No values outside `tokens.css`.
