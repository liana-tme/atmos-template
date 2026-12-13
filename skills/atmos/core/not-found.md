# 404 page — core rules (do not edit)

Source: `src/app/not-found.tsx`, `src/sections/not-found/NotFound.tsx`. Shown for every address that doesn't exist (also `/404`). Not indexed by search engines.

## Structure
- The `SpherePage` frame (see components): tag, title (up to `not-found-title`), line, the sphere (`not-found-sphere`) and its own sky.
- In the heading, `sphere-page-heading` under the line: the white `Button` leading home.
- The navigation shows the wordmark here, the footer follows.

## Motion
- Only the sphere, the stars and the button hover. Nothing else moves.

## Never
- No values outside `tokens.css`.
