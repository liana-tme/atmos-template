# How it works — core rules (do not edit)

Source: `src/sections/how-it-works/`. Home only, right after About's `about-space`.

## Structure
- A `section` with `id="how-it-works"` (the sky's scroll steps use it), `relative z-1`, no background. Padding `section-y` / `section-x`; inside, a grid `content` wide.
- Desktop: two equal halves `steps-columns` apart; the left one stays empty (the sphere moves there while this section passes). Tablet & phone: one column, full width.
- Content (column, `steps-blocks` apart):
  1. Heading group (`steps-heading` apart): `Tag`; the title `h2` in `type-h3` (at most `steps-title`) with the subtitle under it (`type-s`, `text-text-secondary`, at most `steps-subtitle`, balanced), `steps-text` apart; the `white` Button.
  2. The steps: an ordered list, `steps-list` apart, a 1px `white-10` line between steps. A step from tablet up: three equal columns `step-columns` apart — the name (`h3`, `type-s`, white, with its `Icon` in accent, top-aligned) in the first, its text (`type-s`, `text-muted`, balanced, at most `step-text`) or its chips (at most `step-text`; phones `step-chips`) across the other two. Phones: the name above, `step-stack` apart.
- After it: `ScrollSpace id="steps-space"`.

## Motion
- None of its own. While it passes, the sky changes (the sphere moves left on desktop, shrinks on tablet & phone; the stars turn and skew).

## Never
- Nothing in the empty left half on desktop. No cards or boxes around steps. No values outside `tokens.css`.
