# Demo — core rules (do not edit)

Source: `src/sections/demo/` (`Demo.tsx`, `AppWindow.tsx`). Home only, right after How it works' `steps-space`.

## Structure
- A `section` with `id="demo"`, `relative z-1`, no background (the sky behind it is dark by now). Padding `section-y` / `section-x`; inside, a column `content` wide, centred, `demo-gap` apart.
- Heading (centred, at most `demo-heading`, `demo-heading-gap` apart): `Tag`; the title `h2` in `type-h2` (at most `demo-title`, balanced); the subtitle (`type-s`, `text-text-secondary`, at most `demo-subtitle`).
- The card: full width, `radius-card`, a 1px `white-6` outline drawn inside, clipped, padding `demo-card-top` / `demo-card-x` / `demo-card-bottom`, its parts `demo-gap` apart. Behind them, its own small sky: `CardSky` with the dark blurred oval (`shade`: `--hero-shade`, `hero-shade-w` × `hero-shade-h`, `demo-shade-top` above the card).
- In the card: the computer's menu bar (app name in `type-xxxs-bold`, menu words in `type-xxxs` `text-secondary` `ui-xl` apart; at the right battery, Wi-Fi and search icons and the time, `ui-l` apart) and the app window picture.
- The app window (`AppWindow`) is a picture built from text, `window` wide, `radius-window`, page colour, fading out at its bottom (`--window-fade`): title bar (`window-bar`, three `window-dot` dots in error / warning / success), sidebar (`window-sidebar`, wordmark in `type-logo-sm`, nav items with icons, a line, the selected item on `white-4`, Settings at the bottom) and the chat (title and version; the question on `accent-secondary` in white, at most `ui-ask`; the answer on `white-4`, at most `ui-answer`, with a data block of level bars: `accent` on `accent-20`, `ui-level` thick, filled by each `level`; the offer at most `ui-offer`; the input on `white-4` with a `white-6` outline and its tiny note in `type-micro`). All lines inside are `white-6`.
- Tablet & phone: smaller paddings. Phones: the window keeps its full width and is cropped by the card at the right, a little see-through (`--demo-window-dim`); the last menu word and the battery are hidden.

## Motion
- The question and the answer rise in (`Reveal`, the answer one step later) each time the card comes on screen. Nothing else moves except the card's stars.

## Never
- The window picture is not an interface: nothing in it is a link, a button or reacts to hover; it is hidden from screen readers. No photo or screenshot instead of it. No values outside `tokens.css`.
