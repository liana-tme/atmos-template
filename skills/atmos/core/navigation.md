# Navigation — core rules (do not edit)

Source: `src/sections/navigation/`. Every page, mounted once in `src/app/layout.tsx`.

## Structure
- A `header` fixed over the top (`z-10`), no background, backdrop blur `nav`; padding `nav-y` top and bottom, `section-x` at the sides; content `content` wide, centred.
- Left on Home (column, `nav-lines` apart): `PulseDot` + the status (`type-xs`, `text-text-secondary`, `nav-lines` apart); under it the `Clock` — date and time from tablet up, time only on phones.
- Left on every other page: the wordmark (`type-logo`) linking home (`usePathname` decides).
- Right: the `glass` Button.
- The bar keeps `view-transition-name: site-nav`.

## Motion
- On load it slides down from `--motion-nav-in-from` (`--motion-nav-in`, `--ease-spring-nav-in`, after `--motion-nav-in-delay`).
- Scrolling down hides it (up `--motion-nav-hide-to`, fading out); scrolling up brings it back (`--motion-nav-hide`, `--ease-spring-nav-hide`). Near the top it always shows. Reduce motion: fade only.

## Never
- No links row, no menu, no wordmark in this bar on Home (no status on other pages). No background colour. No values outside `tokens.css`.
