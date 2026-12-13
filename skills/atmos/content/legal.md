# Legal pages — what the owner changes

Files: `src/sections/legal/pages/` — one file per page (`privacy-policy.ts`, `terms-of-service.ts`), all listed in `pages/index.ts`.

- **Each page:** `slug` (its address, `/legal/<slug>`; the footer links must match), the title, the version and the date, a lead paragraph of two or three sentences.
- **Sections:** a numbered title ("1. Information we collect") and its blocks, in order: a paragraph is text; a list is an array of short points; a paragraph with a link is `{ text, link: { label, href }, after? }` (your e-mail as `mailto:you@example.com`).
- **A new page:** copy a file, change its slug and text, list it in `pages/index.ts`, and add it to the footer's Legal column.
- These texts are samples: have your own reviewed for your business and country.
