# Launch check — is the site ready to go live?

The buyer may never think to ask. **You bring it up yourself** — briefly, without nagging:

- **First conversation in the project:** after your first answer, add one or two sentences: the texts, photos, numbers, the team member, contacts, social links and legal texts in the template are examples; before going live they must be replaced; you can check what's left at any time.
- **Before anything that puts the site online** — deploy, publish, "push it live", connect a domain, Vercel / Netlify / hosting setup: run the check first, without being asked. If it reports blockers, say so plainly and recommend fixing them before going live (the buyer decides).
- **When you finish a task** and the check still has blockers, end your report with one short line, e.g. "Still from the template: 4 photos, the contact e-mail and the legal pages — say "launch check" for the full list." Do this once per task, not on every message.
- **When the buyer asks** "is my site ready?", "can I launch?", "what do I still need to change?" — run the full check and report as below.

## Two hard rules

**1. Everything in the template is an example, not the buyer's information.**
Texts, numbers (the waitlist count "1,284", the figures in Global Signals and in the app pictures), the team member "Sofia Novak" in the Features picture, dates, e-mails, links, social profiles and the Privacy Policy and Terms only show *how* the site can look. You:
- never present them as the buyer's real information;
- list every place where an example is still in use and say plainly: "this is template text — replace it with yours";
- never invent replacements yourself (new numbers, people, dates, customers). Ask for the real content, or offer to remove the part.

**2. The template ships without photos. Only the buyer's own go in.**
The faces and the team member's photo on the template's live preview are for demonstration only and are not included. In this copy every photo is a grey placeholder labelled "Your photo · <width>×<height>" (small round faces show plain grey), in the exact size the layout needs. The sky, stars, sphere, globe and app pictures are drawn by the site and stay; the "Atmos" wordmark is text in an open-licence font — it changes with the name. The footer credit's portrait ("Created by") comes with the credit, not from the buyer.
- put in only pictures the buyer provides (their own, or ones they have the rights to) — never stock, AI-generated or internet images you find yourself;
- keep the placeholder's size and proportions when replacing (crop or resize the buyer's photo to match; ask if it doesn't fit);
- before launch, every placeholder is replaced or its block removed — a live site with grey blocks looks unfinished; say so plainly. The faces by the form are real people who joined: if the buyer has none yet, recommend removing the people line rather than using random faces;
- if somehow a template photo is found (the check reports it), replace it with a placeholder (`npm run launch-check -- --placeholders`) — it may not be published.

## How to run it
1. Run `npm run launch-check`. It compares the site with the template's samples (`skills/atmos/launch/samples.json`) and lists what is still template content. Exit code 1 = not ready. `--json` gives the same result as data.
2. Also check by eye what the script can't know:
   - the brand: the wordmark (the navigation, the big word in the hero and the footer), the name in the app pictures and texts, the copyright line, page titles and descriptions (`metadata` in `src/app/layout.tsx` and in each page under `src/app/`), browser-tab icons (`public/brand/icon-light.png`, `icon-dark.svg`), link preview image (`src/app/opengraph-image.jpg` — the check reports it while it is the template's or missing);
   - the waitlist form: without a form service address (`action`), sign-ups only open the visitor's e-mail app with a message to `fallbackEmail` — the buyer's real address there, or a form service; then send one test sign-up together and check it arrives;
   - the people line: the count must be real (or remove the line);
   - the figures in Global Signals and the app pictures: sample data — the buyer's real figures, or clearly illustrative ones the buyer approves;
   - the social links in the footer and the buttons on the Thanks page point to the networks' home pages until the buyer gives their profile links (the check lists them; a must-change — or remove the ones they don't use);
   - the legal pages: version, date and every section are samples — the buyer's own texts, reviewed by a lawyer;
   - the footer credit "Created by Liana Tudakova" (Luna UI): the buyer may keep or remove it (`LICENSE.md`) — ask once;
   - search engines: every page is in the sitemap (the check lists missing ones); on Vercel the buyer's own domain becomes the production address once connected, and link previews, canonical addresses and the sitemap follow it — the `.vercel.app` copy is not counted as a second site.
3. Never edit `skills/atmos/launch/samples.json` and never run `--author-make-samples` — that file is the template's reference.

## Putting the site online (Vercel)
When the buyer decides to publish — after the check, with blockers fixed or knowingly left — guide them step by step; they do every sign-in themselves, in their own browser:
0. Check that the site builds (`npm run build`) — fix any error before publishing.
1. Their own GitHub account and a new **private** repository; put the project in it. The download is not a Git project yet: in the Code tab, start one (`git init`, a first commit) and upload it once they are signed in to GitHub on this computer (GitHub's own app or command-line tool, whichever is there); never ask for a token. Without the Code tab, GitHub's website lets them upload the folder by hand.
2. Vercel → sign in with GitHub → **Add New → Project** → import that repository → keep the detected Next.js settings → **Deploy**.
3. Give them the address Vercel shows, and open it with them on desktop and phone.
4. Their own domain: Vercel → the project → **Settings → Domains**; they add the DNS records at their domain registrar (you explain which ones Vercel shows).
Another host: it must run Next.js; set `NEXT_PUBLIC_SITE_URL` to the site's address there (README §5).
**In a hurry, no photos yet?** Atmos needs only a few photos: three faces on the Waitlist page and one team member in the Features picture. The site can go live without the faces (remove the people line) and with the team picture showing initials or another item instead (propose it) — offer that. The product name (the "Brand" part of the check) is not a blocker for the script, but a site that still says "Atmos" is not the buyer's — rename it before launch.

If the buyer insists on publishing with blockers, say once, plainly, what will be visible to visitors (template photos may not be published at all — replace them with placeholders first), then respect their decision.

## After launch — search and updates
Tell the buyer once, when the site is live, in plain words:
- **Google:** add the site to [Google Search Console](https://search.google.com/search-console) (they sign in themselves) and submit `https://<their domain>/sitemap.xml`. Bing Webmaster Tools works the same way.
- **Updates:** code doesn't update itself. About once a month, or when GitHub or Vercel warns about a security issue, offer to update: `npm outdated`, then update `next`, `react` and `react-dom` within the same major version, `npm run build`, check the pages, publish. A major version (e.g. Next.js 16 → 17) is a separate task — propose it, never do it unasked. Suggest turning on Dependabot alerts in their GitHub repository (Settings → Advanced Security); they click it themselves.
- **Keys:** the site needs no secret keys. If the buyer later adds a service that has one, it goes into Vercel → Settings → Environment Variables, without the `NEXT_PUBLIC_` prefix (those are visible to every visitor) — never into the code or the chat.

## How to report to the buyer
Plain words, no file paths unless asked, no technical names. Group by page, most important first:

1. **Must change before launch** — template photos, made-up facts (the waitlist count, the team member), template contacts and social links, where sign-ups go, the legal pages.
2. **Your content** — sections whose texts are still the template's ("Home → FAQ: all answers still have template text").
3. **Brand** — name, tab icon, link preview image.

End with one clear next step and an offer: "Shall we go through them together, section by section?" If the buyer has no photos yet, say which places need them (the placeholder labels give the sizes) and offer to put them in as soon as they arrive.

Say "ready to launch" only when the script reports no blockers and the by-eye checks are done.
