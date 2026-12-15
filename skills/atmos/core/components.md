# Shared components — core rules (don't change existing entries; new components add theirs at the end)

Source: `src/components/` and `src/lib/`. Reuse these; never rebuild them with plain markup.

## Page layout (all pages)
- Dark page (`bg-page`), white and grey text. Content is never wider than `content` (1200, centred), with `section-x` at the sides (36 desktop, 30 tablet, 20 phone).
- Home: the Hero stays in place (sticky, one screen tall, behind everything); every later section scrolls over it. Between the hero and the first sections there are empty scroll rooms (`ScrollSpace`, `scroll-space` = half a screen) where only the sky changes.

## Text wrapping (all sections)
- No orphan words (a single word alone on the last line), on any screen. Headings wrap evenly (`text-wrap: balance`, set globally), paragraphs use `text-wrap: pretty`; labels that must stay on one line get `whitespace-nowrap`. Check phone, tablet and desktop after each change.

## Smooth scrolling (`SmoothScroll/`)
- Mouse-wheel scrolling is soft (`--motion-scroll-lerp`); touch scrolling stays native. Mounted once, in the layout. Links to a place on the same page glide there. Reduce motion: normal scrolling. Never add `scroll-behavior: smooth` in CSS.

## Page change (`src/app/globals.css`)
- Moving to another page, the new page wipes in from the bottom with a soft edge (`--motion-page-duration`, `--ease-page`), over the old one; the navigation stays put (`view-transition-name: site-nav`). The browser's own view transitions: links stay plain `<a>`, browsers without them just show the new page. Reduce motion: no wipe.

## Scroll steps (`ScrollSteps/`, `src/lib/scroll-steps.ts`)
- Layers that fade, move, grow or turn while the page scrolls are a `ScrollSteps` box with a token name (`--scroll-<name>` in `tokens.css`). The token lists steps: the `id` of a part of the page and the values the layer reaches while that part passes the screen (from its top at the bottom of the screen to its bottom at the bottom of the screen). Values not listed go back to the start (opacity 1, no move, scale 1, no turn). A step whose part isn't on the page is skipped.
- `--scroll-<name>-smooth: <stiffness> <damping>` makes the layer follow on a spring instead of exactly.
- Per-screen steps: override the token in the `@media` blocks of `tokens.css`.
- One shared loop for the whole page that runs only while scrolling or settling, and writes transform and opacity directly — never animate scroll effects with React state. While faded out or shrunk to nothing the box has `data-hidden="true"`, and live effects inside it pause.
- `ScrollSpace id="…"`: an empty half-screen scroll room whose id a step can name.

## Button (`Button/`)
- A round pill link, label `type-xs-bold`, padding `button-y` / `button-x`. The 1px outline is its own layer on top of everything inside (`::after`), so the starry picture never covers it. `glass` (main): `bg-white-4`, a 1px `white-12` outline drawn inside, backdrop blur `button`, small drop shadow, white label. `white`: solid white, black label, sides `button-x-white`.
- Hover (one spring, `--motion-button`, `--ease-spring-button`): the outline turns `button-line-hover` with a soft blue glow (`shadow-button-hover`); our starry picture (`public/textures/button-stars.png`) fades in behind the label and eases after the pointer; the label rolls up and away, blurring, as the same label rises in from below. White button on hover: the label turns white over the stars, no glow.
- Content: `{ label, href, newTab? }`. Empty `href` = a placeholder.
- `submit`: the same button as a form's submit `button` (no href); `error` paints the white button `error` red with a white label; `labelType` swaps the label style; children sit over the label (a spinner).

## PageSky (`PageSky/`)
- The sky behind the inner pages (fills its section, behind everything): page colour, the blue glow rising from the bottom (`--hero-glow`, `hero-glow-h` tall, `hero-glow-bottom` below, overhanging `hero-glow-x`); with `shade`, the dark blurred oval over the top, placed as in the home hero (`--hero-shade`, `hero-shade-top` above the top, `hero-shade-w` × `hero-shade-h`, `blur-hero-shade`); and the `Starfield` on black over all of it, fading out towards the bottom (`--hero-fade`), so the top is black and the glow shows only low down.

## SpherePage (`SpherePage/`)
- The frame of the short pages (waitlist, thanks). One section, everything centred, padding `sphere-page-top` / `sphere-page-bottom`, `section-x` at the sides; the content and the sphere `sphere-page-gap` apart.
- Content (up to `sphere-page-content`): the heading — the `Tag`, `sphere-page-heading` below it the title (`type-h1`, h1, up to `sphere-page-title`, balanced) and `sphere-page-text` below that the line (`type-s`, secondary, up to `sphere-page-line`, balanced), then `actions` `sphere-page-heading` lower; then `children`, `sphere-page-parts` apart.
- The `ParticleSphere`, `sphere-page-sphere` square, fading out at its bottom (`--hero-fade`).
- Its own sky: `PageSky` with the oval.
- Content: `{ tag, title, text }`. A page may set its own title width (`titleClass`) and sphere size (`sphereClass`), token classes only.

## SocialButtons (`SocialButtons/`)
- A row of square buttons (`social`, `radius-social`, `social-gap` apart): a white line icon (`social-icon`, 1.5 lines, our own drawings: threads, instagram, linkedin, x) inside a 1px `white-12` outline drawn inside. Each opens its profile in a new tab and has a label for screen readers.
- Hover / keyboard focus: the button fills white and the icon turns black (`--motion-social`, `--ease-soft`). Reduce motion: no fade.

## WaitlistForm (`WaitlistForm/`)
- The e-mail field and the white submit Button side by side on every screen, `form-gap` apart, up to `form`. Field: round (`radius-field`), `bg-white-4`, 1px `white-8` line (`white-24` while typing), `type-field`, placeholder `text-muted`, height `field`, sides `field-x`. Button: width `submit`, label `type-s-bold`, its own hover.
- States: loading = a spinner (`spinner`, ring `spinner-stroke`, `--motion-spinner`) instead of the label; sent = the success label, then `successHref`; no form service = the visitor's e-mail app opens with the address written in (prepared label); failed = red, typing again resets it.
- Sending: `useStaticForm` — POST to the form service address in `action`; empty `action` = e-mail app fallback. Static site, no back end.

## SocialProof (`SocialProof/`)
- Three round faces (`avatar`) overlapping within `avatars`, then "Join 1,284+ people on the waitlist" (`type-s`, secondary; the number `type-count`), `proof-gap` apart, one line. The number counts up from `from` to `to` once it is on screen (`--motion-count`, `--ease-count`), with thousands commas. Reduce motion: the final number.

## PulseDot (`PulseDot/`)
- The accent dot (`pulse-dot`) with a ring that grows to `pulse-ring-big` and brightens, fades, and shrinks back (`--motion-pulse`, `--ease-pulse`), forever. Reduce motion: still dot. Pure CSS.

## Clock (`Clock/`)
- The visitor's own date and time, ticking each second: "10 December • 03:45:20 PM" (`withDate={false}`: time only). Shown once the page runs in the browser; its line keeps its height before that. Text style `type-clock` (Inter Medium 14, accent).

## FitText (`FitText/`)
- One line sized to its box's width and centred: takes `--fit-share` of the width, never past `--fit-max`, estimate `--fit-estimate` before it measures. For the wordmark only.

## ParticleSphere (`ParticleSphere/`)
- `--sphere-points` points evenly over a sphere, accent colour, turning slowly clockwise (`--sphere-turn`); far points smaller and dimmer. The pointer pushes nearby points away (`--sphere-push-radius`, `--sphere-push`), a click harder (`--sphere-click`); no pointer effect on phones and touch screens (`--sphere-cursor`).
- One 2D canvas the size of its square box (at most 2× pixels). Draws only while on screen, not hidden by its scroll steps, and the tab is open. Reduce motion: one still frame.
- Never replace it with a big fixed-size canvas or a 3D library.

## Starfield (`Starfield/`)
- Tiny `accent-secondary` stars (radius `--stars-size-min`–`--stars-size-max`) that twinkle (`--stars-twinkle`) and drift (`--stars-drift`); their number follows the area (`--stars-density`), so phones draw fewer. One canvas (at most 1.5× pixels), draws only on screen with the tab open. Reduce motion: still.
- The page has **one** large sky with stars (in the Hero). Never add a second full-screen Starfield: let sections be clear so the sky shows through. Only a card that holds its own small sky (`CardSky`: the Demo, Features and Capabilities cards) may have its own Starfield, sized to the card — it draws only while the card is on screen.

## CardSky (`CardSky/`)
- A card's own small sky, behind its content (the card is `relative isolate`, clipped, `radius-card`, a 1px `white-6` outline drawn inside): page colour, `--demo-glow` rising from the bottom, its own `Starfield` on black fading out towards the bottom (`--hero-fade`). `shade` adds the dark blurred oval over the top (Demo); `grain` adds a still film grain (`--grain` at `--grain-strength`, made in the browser, no file) (Features). Use it for every card with a sky; never copy its layers by hand.

## WordWall (`WordWall/`)
- Monospaced lines (`type-wall`, Trispace) filling its box, in which words surface out of random characters: lines fill in one after another from the top (`--motion-wall-step` apart), each scrambling for `--motion-wall-line` before it settles — the words in `accent`, the rest blank; the words hold (`--motion-wall-hold`), the lines clear the same way, the wall rests (`--motion-wall-rest`) and starts again with the words in new places (the middle band of lines).
- Redraws `--motion-wall-fps` times a second, only the lines that change, only while on screen with the tab open (`useLive`). Before it runs, off screen and with reduce motion: the words, still. Hidden from screen readers. For the Capabilities picture only.

## Globe (`Globe/`)
- A planet on one 2D canvas, filling its box (diameter `--globe-scale` of the shorter side), turning like the Earth (`--globe-speed` degrees a second) with the north tilted towards the viewer (`--globe-lat`). Dark sea (`globe-ocean`), a meridian and a parallel every `--globe-grid` degrees (`accent-40`), land as accent dots (`--globe-dot`, brighter towards the middle), coastlines (`--globe-line`, accent), glowing accent markers (`--globe-marker`). A soft, uneven fade over it (`--globe-mask`).
- The map is `world.ts` (Natural Earth 1:110m land, public domain); it loads only when the globe comes near the screen. It turns only while on screen with the tab open; phones draw `--globe-phone-dots` of the dots. Reduce motion: still. Its description for screen readers comes from the section's content.

## WordReveal (`WordReveal/`)
- A paragraph whose words turn from `text-placeholder` grey to white one after another, left to right, while its top rises from `--reveal-from` to `--reveal-to` of the screen height; it follows the scroll on a spring (`--reveal-spring`). Each word's white copy sharpens from `--blur-reveal` as it comes in. Words keep `--reveal-word-gap` after them and `--reveal-line-gap` under their line.
- One number (`--p`) is written to the paragraph once a frame, only while it is near the screen and moving; each word works out its own look in CSS. Never animate words one by one in JavaScript or React state.
- Screen readers get the sentence once (`sr-only`); the word pieces are hidden from them. The last two words always share a line (no orphan). Plain wrapping, no `balance` / `pretty`. Reduce motion: all white.

## Reveal (`Reveal/`)
- A part that rises in from `--spacing-reveal-rise` lower while fading in (`--motion-reveal`, `--ease-soft`) each time it comes on screen, and goes back down out of sight when it leaves, so it plays again next time. `step` makes it wait `step × --motion-reveal-step` (for parts that follow one another). One shared observer for the page. Reduce motion: always shown. Use it only where the design has this motion (the Demo chat).

## Sections (all pages)
- Sections have padding `section-y` top and bottom (120 / 100 / 80) and `section-x` at the sides; content `content` wide, centred. Home sections over the sky have no background and sit `relative z-1`.

## Tag (`Tag/`)
- The small uppercase label above a section title: `type-tag` (Trispace 12, accent). Short: two or three words.

## Chip (`Chip/`)
- A small plate with a short label: `type-xs`, `text-muted`, `bg-white-4`, a 1px `white-8` outline drawn inside, `radius-chip`, padding `chip-y` / `chip-x`, one line. Chips sit `chips` apart and wrap. Not clickable and never styled like a button.

## Icon (`Icon/`)
- Line icons on a 24 × 24 grid (Lucide based, see `LICENSES.md`), 1.5 lines, round ends, the current text colour. Names: the keys of the icon list in `Icon.tsx` — e.g. database, chart-line, gauge beside labels, and small interface icons for the mockups (battery-low, wifi, bell-ring, octagon-alert, cloud-alert, file-text, sparkles, arrow-up …). Beside a label: `size-icon`, `icon-gap` apart. New icons: lines only, same grid and line — drawn for this site or taken from Lucide and redrawn on this grid.
