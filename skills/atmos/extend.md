# Extending Atmos — new pages and sections

How to build anything new (an About page, a pricing block, a new Home section…) so that it looks and behaves like Atmos.
Read `SKILL.md` first; `core/` rules always apply.

The person you work with is the buyer of the template. They may not be a developer. Talk to them in plain words, in their language; no jargon, no file paths unless they ask.

---

## 1. The main rule
1. **Reuse first.** Look for a ready section or detail (catalogue in `SKILL.md` and `core/components.md`) that does the job, and fill it with new content. If a ready section shows something that is only true for the template — the waitlist count, the figures in Global Signals, the team member — don't show it as the buyer's own: ask for the real value, or leave that part out (the look stays the same).
2. **If nothing fits, create a new one in the Atmos style.** "New" never means "different": the new piece uses only Atmos's values, type styles, shapes and motion (§5), so nobody can tell it was added later.
3. **Anything new is proposed before it is built** (§2). The buyer decides; you recommend.

## 2. How to work (every request)
1. **Understand** what the page or block is for and what goes on it. Ask only what you can't infer.
2. **Ask about the first screen** of a new page (§4).
3. **Propose a plan** in plain words, one short list:
   - the page from top to bottom, block by block;
   - for each block: *ready* (which one) or *new* (what it is and why nothing ready fits);
   - for every new piece — a card, a section, a motion — the **best solution** in one or two sentences; if there is a real choice, give two options and say which you recommend and why.
4. **Build only after the buyer says yes.** If they change something, update the plan first.
5. **Check, silently, before you report** (§7). Fix what you find.
6. **Report** in two or three plain sentences: what is on the page, where to change texts and pictures, anything still open. Do not mention internal checks by their technical names. When the buyer seems done, offer the launch check (`launch-check.md`).

## 3. The frame of every page
Every page has the same frame, placed once in `src/app/layout.tsx` — never leave a part out, never build your own version:
- The **Navigation** (`src/sections/navigation`): a clear bar with the wordmark (on Home: the live status and clock) and the "Join waitlist" button. It hides while scrolling down and comes back on the way up. A new page can be reached from the footer's link columns; if the buyer wants links in the bar, propose a few `type-xs` links in the same clear bar and say it is new.
- The **Footer** (`src/sections/footer`) at the bottom: contact, link columns, the big wordmark and the bottom line over its own sky. Add a new page to a link column (`footer/content.ts`) so it can be found.
- Moving between pages, the new page wipes in (`globals.css`); links stay plain `<a>`.
- A page = `src/app/<address>/page.tsx` with `metadata` (title `"<Page> — <Brand>"`, description) and one `<main>` that only puts sections in order (look at `src/app/thanks/page.tsx`).
- Add the new address to `pages` in `src/app/sitemap.ts`. A page that shouldn't show in search results (a thank-you page) gets `robots: { index: false }` in its `metadata` instead. A new form starts with `<input {...spamTrap} />` (`useStaticForm`).
- One `h1` per page. Section headings `h2`, card titles `h3`. Pick the look with the `type-*` style, not with the tag.

## 4. The first screen — always ask
The template has three kinds. Ask which one the buyer wants (show them the matching page).
- **Sky and big word:** like Home (`src/sections/hero`): the sky with stars and the sphere stays in place while the page scrolls over it; a title and the big wordmark. Only one page has it — Home.
- **Sphere page:** like Waitlist, Thanks and 404 (`SpherePage`): a tag, a title, one line, optionally a form or buttons, the sphere below, over the page sky. For short pages that ask for or confirm one thing.
- **Text page:** like the legal pages (`PageSky` without the oval, one left-aligned column): for long reading.

## 5. Building a new section or detail
**Where it lives**
- A section: `src/sections/<name>/` with `<Name>.tsx` (layout), `content.ts` (every text, image, link) and, when it helps, a `.module.css` for what classes can't say. Pick a name not yet taken (`about` is the Home statement): a new page's first screen is `<page>-hero` (e.g. `about-hero`).
- A reusable detail (card, control): `src/components/<Name>/`.
- Write the rule for it at the same time: `skills/atmos/core/<name>.md` (layout rules) and `skills/atmos/content/<name>.md` (what the buyer changes); add both to `SKILL.md`, a detail also to `core/components.md`. Adding new files or new entries to `core/` is expected; what you never do is change or remove the existing rules there.
- Changing a ready section or detail is allowed only to make it reusable without changing how it looks (an optional part, a new variant). Say so in the report.
- The buyer's own page layout (which blocks a page shows, in which order) lives in `src/app/**/page.tsx`; `core/` keeps describing the template's sections and stays unchanged. Update the matching `content/*.md` so it describes the buyer's site.
- A block removed from every page: delete its section folder too (and its `core/` / `content/` notes from the list in `SKILL.md`), so nothing unused stays behind and the launch check stays honest.
- Text you leave for the buyer to write: mark it with **TO WRITE** (e.g. "TO WRITE: one sentence about pricing") and tell them.

**What it may use — only this**
- Values from `src/styles/tokens.css`: colours, spacing, radii, shadows, motion, breakpoints. Never a `#hex`, a `px` number or an arbitrary `[…]` class in a section or component. If a value is missing, add a **named** token to `tokens.css` (with a comment and phone / tablet / desktop values) — but only when it follows Atmos's scale. Search `tokens.css` first: the name must be new (e.g. `team-*` is the Features picture, so a team section uses `member-*`). If it doesn't, ask the buyer (§8).
- Type styles `type-*` only (list in `tokens.css`). Never a new font or font size outside them. The wordmark font (`font-logo`) is for the brand name only.
- Every link must lead somewhere real — never `#`.
- Ready details: `Button`, `Tag`, `Chip`, `Icon`, `CardSky`, `PageSky`, `SpherePage`, `WaitlistForm`, `SocialProof`, `SocialButtons`, `Reveal`, `Clock`, `PulseDot` (full list in `core/components.md`). The ready `Faq`, `HowItWorks`, `Features` and `Cta` sections can be reused with new content.

**Looks — what makes it Atmos**
- Dark page (`bg-page`), white headings (`text-primary`), `text-secondary` and `text-muted` for quieter text. One colour: the soft blue `accent` — tags, small highlights, the sphere and stars. Green only for "live", red only for errors.
- One centred column up to `content` with `section-x` at the sides; sections have `section-y` top and bottom. On Home, sections are clear (no background of their own) so the one sky shows through.
- A section starts with a centred heading group: a `Tag` (two or three words), a `type-h2` title and, when needed, one `type-s` line in `text-secondary`.
- Cards are dark and quiet: a card with a picture gets its own small sky (`CardSky`, `rounded-card`, thin `white-6` outline); lists and frames use thin `white-10` lines, never heavy borders or shadows. App pictures are drawn in code (windows, menus, charts, `radius-window`), never screenshots.
- Buttons: the glass pill (main) or the white pill (one strong action per screen), both with the starry hover. Never coloured or outlined buttons.
- Icons: line icons (`Icon`, 24 grid, 1.5 lines; Lucide based, see `src/components/Icon/LICENSES.md`) — new icons drawn the same way or taken from Lucide and redrawn on the same grid.
- Photos: only the buyer's own. Alt text describes the photo in a few words; beside a visible name, "Photo of <name>". Until they arrive, make a "Your photo" placeholder of the size the layout needs: `npm run launch-check -- --new-placeholder public/images/<folder>/<name>.jpg <width>x<height>` (it is labelled with its size, and the launch check lists it until the buyer's photo replaces it). Never stock, AI or internet images.
- Layout per width: desktop (≥ 1200), tablet (≥ 810), phone. Decide all three before coding; phone is one column.

**Motion**
- Atmos moves slowly and on purpose: the sky turns and the sphere moves while Home scrolls (`ScrollSteps`), the About statement turns white word by word, the app pictures run small loops, buttons light up on hover, pages wipe in.
- A new motion is allowed only when the buyer agreed to it in the plan, and it must feel like Atmos: the easings and durations from `tokens.css` (`--ease-*`, `--motion-*`), slow and soft, never flashy; loops only while on screen. Respect reduced motion (still version). Add its values as tokens.
- **Never add another full-screen star sky, sphere or globe:** they are drawn live and cost speed. Reuse the ones there are; a new card with a sky uses `CardSky`.

**Forms and other inputs**
- The site is static: a form can't send anything by itself. The ready `WaitlistForm` (with `useStaticForm`) posts to a form service the buyer signs up for — they give you only the public form address, never a password — or, without one, opens the visitor's e-mail app. Never fake a "sent" message. The waitlist asks for the e-mail only.
- A longer form (contact: name, e-mail, message) reuses `useStaticForm` and the same field look (`radius-field` round field, `bg-white-4`, thin `white-8` line, `type-field`, height `field`); the message box is a `textarea` with a new named height token and `rounded-card` corners. Its button is the white `Button` with `submit`. After sending, stay on the page, clear the fields and show the "sent" state on the button; typing again brings the button back (the Thanks page is written for the waitlist — use it only if the buyer rewrites it).

**Code**
- Static site: no login, database, payments or tracking.
- This Next.js version differs from older ones: read `node_modules/next/dist/docs/` before using an API you are not sure about.
- Ask before adding any new package, and explain why in one sentence. Never add a 3D or animation library: the sky, sphere and globe are drawn by small canvases on purpose.
- Never ask for passwords, keys or tokens in chat. The buyer signs in to services (hosting, form service, domain) in their own browser; you only need public values.

## 6. The buyer's colours and font
Change values only in `src/styles/tokens.css`, never the sections. One change there repaints the whole site.

**Colours** (top of `tokens.css`, "Colors"):
| Variable | What it paints |
|---|---|
| `--color-page`, `--color-black` | the page and the deep sky behind the stars — keep them very dark; the layout is designed for a dark site |
| `--color-text-primary`, `--color-text-secondary`, `--color-text-muted` | headings and key text, supporting text, quiet text |
| `--color-accent`, `--color-accent-secondary` (and their `-40`, `-24`, `-20`) | tags, highlights, the sphere, stars, globe dots |
| `--color-hero-glow-*`, `--color-footer-glow-*`, `--color-hero-wordmark-*` | the blue glow rising from the bottom of the skies and the big wordmark |
| `--color-white-*` | thin lines, glass fills |
| `--color-success`, `--color-error`, `--color-warning` | live dots, errors and small status marks only |

- Atmos is blue on purpose: the accent, the glows and the wordmark are one family. If the buyer wants their brand colour, change the accent and the glows together (lighter at the top, deeper at the bottom), and show them before going further.
- **Check contrast** before saving: normal text at least **4.5 : 1** against its background, large headings, icons and buttons at least **3 : 1**. If a brand colour fails, propose a lighter/darker shade of it and explain why.

**Font**
- Only fonts with an open licence (SIL OFL or similar — e.g. most Google Fonts) or a font the buyer has a web licence for. Ask if unsure.
- Self-hosted, never loaded from Google at runtime: put the font file (`.woff2`) and its licence (`OFL.txt`) in `src/fonts/<font>/`, list it in `src/fonts/README.md` and `LICENSE.md` (Fonts), connect it in `src/app/layout.tsx` (`localFont`, same `variable` name or update `--font-*` in `tokens.css`).
- Body text → Inter's place; headings → Inter Display's place; tags → Trispace's place; the wordmark → Hooskai's place (a wide, geometric display font keeps the look). Keep the `type-*` sizes; only adjust a size or line height in its `@utility` if the new font looks clearly larger/smaller.
- A new font changes line lengths, and the big wordmark is sized to fill its width: re-check every page at 1440 / 810 / 390 for overflow and lone words (§7).

## 7. Checks — always, without being asked
Before every report:
- Look at the page at **1440, 810 and 390 px** wide. Nothing overflows sideways, nothing overlaps, spacing matches the rest of the site.
- **No lone word on the last line** of any heading, card text or paragraph, at all three widths. Headings balance and paragraphs wrap "pretty" by themselves (`globals.css`); add `text-balance` to short centred lines and card texts.
- No values outside `tokens.css` in the new files; texts only in `content.ts`.
- Type check passes (`npx next typegen && npx tsc --noEmit`); the page opens without errors.
Never ask the buyer to do these checks, and never list them by technical name — say "checked on phone, tablet and desktop".

## 8. Stop and ask the buyer when
- a colour, size or effect is needed that is not in `tokens.css` and does not follow the scale;
- the request would break the Atmos look (a light theme, several bright colours, outlined or coloured buttons, busy animation, another big moving sky) — explain the trade-off and propose an Atmos-style alternative;
- legal texts are needed (another policy) — build them only as a **sample**, marked as such, and say a lawyer must review them;
- the request needs login, payments, a database or another service;
- the request goes beyond the license (`LICENSE.md`) — e.g. packaging it as a template, theme or kit to share or sell. Say kindly what the license allows and point to it; don't do it.

## 9. Never
- Change or remove existing rules in `skills/atmos/core/` (adding new ones is fine), or change the existing Atmos sections' design on your own.
- Write values straight into sections or components.
- Copy another website's design, logos or texts.
- Remove `LICENSE.md`, the Luna UI notice or the font licences (`src/fonts/*/OFL.txt`). The footer credit "Created by" may be removed if the buyer wants (`LICENSE.md`).
- Ship legal text as final.
- Invent facts for the buyer (numbers, people, dates, customers). Short connecting lines you write yourself are fine — list them in the report so the buyer can change them.

## Example: an About page (`/about`)
Plan you would show the buyer:
1. First screen — *asked*: sphere page. `Tag` "About", a title, one line, no form. (Ready: `SpherePage`.)
2. Story — ready, with a small variant: the `HowItWorks` section with the buyer's three or four points. On Home its left half stays empty for the sphere and a scroll room follows it; for another page add an optional `split` layout (heading group on the left, steps on the right, no scroll room, button optional) without changing Home, write it in a new `core/` file, and say so.
3. Team — *new*: a `TeamCard` (round photo, name `type-m-bold`, role `type-s` secondary) inside a clear frame with thin `white-10` lines, like the FAQ frame; three columns on desktop, two on tablet, one on phone. Photos: placeholders until the buyer's arrive; never invent names.
4. Closing — ready: the `Cta` card ("Join waitlist").
5. Footer — frame; add "About" to the Explore column.

## Example: a pricing page (`/pricing`)
Plan you would show the buyer:
1. First screen — *asked*: sphere page. `Tag` "Pricing", a title, one line.
2. Plans — *new*: a `PlanCard` (name `type-h5`, price `type-h2`, three lines with a small check `Icon`, a `Button` to the buyer's checkout page) — dark cards with a thin `white-6` outline on `rounded-card`, the recommended plan with its own `CardSky` and the white button; three columns on desktop, one on phone. Recommended over plain boxes because it matches the Features and CTA cards.
3. Questions — ready: the `Faq` section with the buyer's pricing questions. Then the footer (frame).
