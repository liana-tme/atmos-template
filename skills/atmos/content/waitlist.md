# Waitlist page — what the owner changes

File: `src/sections/waitlist/content.ts`.

- **Tag and title:** one word for the tag; a title of four or five words.
- **Line:** one sentence of about fifteen words under the title.
- **Form:** `action` — the address from your form service (Formspree, Basin, …); leave it empty and the button opens the visitor's e-mail app, writing to `fallbackEmail` with `subject`. The field hint and the button words (normal, sending, sent, e-mail app opened, failed) — keep them to two or three words, the button is narrow. `successHref` — the page after sending (`/thanks`).
- **People line:** three square photos of faces (any size, at least 84 px; they show round) with a short alt each; the words before and after the number; `from` and `to` — the number counts up between them.
