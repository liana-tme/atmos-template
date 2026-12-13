# Features — what the owner changes

File: `src/sections/features/content.ts`.

- **Three blocks** (keep three — each has its own picture: overview, team, alerts): tag (two words), title (about nine words, two lines on a computer), subtitle (one sentence, about fourteen words), three items — an icon (a name from `src/components/Icon/Icon.tsx`), a name (three or four words) and a line (five to seven words).
- **Overview picture:** title, one short line and four figures — each a value as written ("42.1 g/kWh"), a label of one or two words and a mark: `up`, `up-right`, `done`, or a short `grade` ("A+") instead. `readings`: a few nearby values the figure rolls through now and then to look live (same length as the value; leave it out to keep the figure still).
- **Team picture:** title and link words; the person's name, role and photo (`public/images/features/`, square, at least 80 × 80 — the template comes with a "Your photo" placeholder); two detail rows (icon, label, value); the menu (three items with icons) and which one the pointer starts on (it then walks through them all).
- **Alerts picture:** the small line ("24/7") and the big word; the alert's title and text — the text is split into `before`, `highlight` (shown in accent blue) and `after`.
Keep the texts about this length so the pictures stay tidy.
