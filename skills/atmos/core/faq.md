# FAQ — core rules (do not edit)

Source: `src/sections/faq/` (`Faq.tsx`, `Questions.tsx`, `Faq.module.css`). Home only, right after Global Stats.

## Structure
- A `section` with `id="faq"`, `relative z-1`, no background. Padding `section-y` / `section-x`; inside, a column `content` wide, centred, `faq-content` apart (on every width).
- Heading: as Demo's (`demo-heading`, `demo-heading-gap`, subtitle `type-s` `text-text-secondary` at most `demo-subtitle`), but the title (`type-h2`, balanced) is at most `faq-title`.
- The frame: full width up to `faq`, `radius-card`, a 1px `white-6` outline inside, the sky blurred behind it (`blur-faq`), padding and gap `faq-pad`:
  - The questions, `faq-divider` apart with a 1px `white-6` line between each. A question (padding `faq-pad`) is a button: the question (`type-m-bold`, at most `faq-question`) and, at the right, the + / − (`faq-icon`, `text-text-secondary`, stroke 1.5) in a round `faq-icon-box`. Its answer (`type-s`, `text-text-secondary`, at most `faq-answer`, balanced) sits `faq-answer-gap` below.
  - The note: `bg-black-40`, a 1px `white-8` outline inside, `radius-ui`, padding and gap `faq-pad`: the question (`type-s`) and its line (`type-xs`, `text-text-muted`), `faq-note-gap` apart, each at most `faq-note`; then the e-mail link (`type-s-bold`, underlined in `text-placeholder`, `faq-underline` below).

## Motion
- All closed at first; one open at a time (opening one closes the other, pressing an open one closes it). Opening: the answer grows open, fades in from `faq-answer-from` to the right, the + turns into − — `--motion-faq` with `--ease-spring-faq`. Reduce motion: no movement.

## Never
- A question stays a real button (`aria-expanded`) with its answer as a region; a closed answer is out of reach (`inert`). No values outside `tokens.css`.
