# Hero — core rules (do not edit)

Source: `src/sections/hero/`. Home only, first section.

## Structure
- A `section`, sticky at the top, one screen tall (`h-screen`), `z-1`, `bg-page`, clipped. Padding `hero-top` above, `hero-bottom` below (36 desktop, 60 tablet & phone), `section-x` at the sides. Content at the bottom, centred. After it: `ScrollSpace id="intro-space"`.
- The sky (decorative, `aria-hidden`, no pointer events except the sphere), back to front:
  1. Glow (`--hero-glow`, deep to light blue going down): `hero-glow-h` tall, overhanging `hero-glow-x` on each side and `hero-glow-bottom` below. Steps `--scroll-hero-glow`.
  2. Shade: a dark oval (`--hero-shade`), `hero-shade-w` wide, `hero-shade-h` tall, `hero-shade-top` above the top, blurred `hero-shade`.
  3. Stars: `Starfield` on `bg-black`, fading out to the bottom (`--hero-fade`), so the glow shows through. Steps `--scroll-hero-stars` (spring) — they turn and grow down the whole page.
  4. Sphere: `ParticleSphere`, `hero-sphere` square (600 / 600 / 355), centred, `hero-sphere-bottom` above the bottom, fading out at its bottom. Steps `--scroll-hero-sphere` (spring): smaller at About; desktop moves left at How it works, tablet & phone shrink; gone by Demo.
- Title block (`content` wide, colour-dodge blend so it brightens against the glow; `hero-gap` between): the h1 in `type-h1-home`, at most `hero-title` wide — right-aligned with `hero-title-x` sides from tablet up, centred on phones; then the wordmark in `FitText`: Hooskai, line height `--hero-wordmark-leading`, −0.03em, no kerning, gradient `--hero-wordmark` (grey at the bottom to blue at the top), `--hero-wordmark-share` of the width, never larger than `hero-wordmark-max`.
- Steps `--scroll-hero-title`: fades out and shrinks to 0.9 through `intro-space`.

## Motion
- On load the title block rises `hero-rise` and fades in (`--motion-hero-title`, `--ease-spring-title`, after `--motion-hero-title-delay`); the sphere does the same (`--motion-hero-sphere-in`, `--ease-soft`). The load motion sits on an inner box, the scroll steps on the outer one — never both on one element.
- Reduce motion: no load motion, no turning, twinkling or pointer effect; scroll steps stay.

## Never
- No button, paragraph or picture in the hero. No second star layer. Never change the wordmark font file (its license forbids changes). No values outside `tokens.css`.
