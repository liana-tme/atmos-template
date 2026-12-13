# Waitlist page — core rules (do not edit)

Source: `src/app/waitlist/page.tsx`, `src/sections/waitlist/Waitlist.tsx`. Every "Join waitlist" button leads here.

## Structure
- The `SpherePage` frame (see components): tag, title, line, the sphere and its own sky.
- Under the heading, `sphere-page-parts` apart: `WaitlistForm`, then `SocialProof` (see components).
- The navigation shows the wordmark here, the footer follows.

## Motion
- Only the sphere (its own turn and pointer push), the stars, the number counting up, and the button hover. Nothing else moves.

## Never
- No back end: the form posts to the owner's form service or opens the visitor's e-mail app. No values outside `tokens.css`.
