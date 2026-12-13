# About — core rules (do not edit)

Source: `src/sections/about/`. Home only, right after the hero's `intro-space`.

## Structure
- A `section` with `id="about"` (the sky's scroll steps use it), one screen tall, `relative z-1` so it scrolls over the hero, **no background** (the hero's sky shows through). Padding `about-y` top and bottom (120 / 100 / 80), `section-x` at the sides; content centred both ways.
- Inside: one `WordReveal` paragraph in `type-about` (Inter Display Light 37 / 32 / 26, line height 1.2), centred, at most `about-text` wide (800 / 700 / 500).
- After it: `ScrollSpace id="about-space"`.

## Motion
- Only the word reveal. While About passes, the sky behind changes by its own steps (stars grow and turn, the sphere shrinks, the glow sinks).

## Never
- No heading, button, picture or card here; no background colour. No values outside `tokens.css`.
