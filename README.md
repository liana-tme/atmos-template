# Atmos — free Next.js website template by Luna UI

A dark, quiet landing page for a climate and data product, in code: **Next.js, TypeScript, Tailwind CSS** — a night sky with a glowing particle sphere that stays in place while the page scrolls over it, a turning globe, live app pictures and a waitlist.

[![Atmos — dark, quiet landing page for a climate and data product](https://luna-atmos.vercel.app/opengraph-image.jpg)](https://luna-atmos.vercel.app)

**AI-ready:** it comes with its own instructions for Claude Code, Grok Build (formerly Cursor), Codex and other AI tools — tell your assistant what you want in plain words, and it keeps the Atmos look.

**[Live demo](https://luna-atmos.vercel.app)** · **Free** for any number of websites · More templates at **[lunaui.co](https://lunaui.co)**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fliana-tme%2Fatmos-template&project-name=atmos&repository-name=atmos)

**Pages:** Home (hero, about, how it works, demo, features, capabilities, global signals, FAQ, closing card) · Waitlist · Thanks (after signing up) · Privacy Policy · Terms of Service · 404

**Get your copy:** press **Use this template** above (choose **Private** for your repository), or **Code → Download ZIP**.

---

## Start here — no coding needed

The site is **already built**. You make it yours by talking to an AI assistant that works inside this folder. You don't need to know how to code.

**1. Install two apps** (once):
- **An AI app that can work with folders.** Either the [Claude desktop app](https://claude.ai/download) — open its **Code** tab (Claude Code needs a paid Claude plan) — [Grok Build](https://grok.com/product/build) (formerly Cursor; check its current plans), or [Codex](https://openai.com/codex) by OpenAI (comes with a ChatGPT plan). In these apps the Atmos instructions load by themselves.
  This is a code project: open it in the **Code** tab — not in Claude Design, Cowork or Framer.
- **Node.js** — the free engine that runs the site on your computer. Download the **LTS** version from [nodejs.org](https://nodejs.org) and click through the installer.

**2. Get your copy** (Use this template, or Code → Download ZIP and unzip it) and **open the folder** in your AI app.

**3. Paste this message** to start (you can use it in any AI tool):

```text
This is the Atmos website template by Luna UI, and the site is already built.
Before doing anything, read AGENTS.md and skills/atmos/SKILL.md in this folder
and follow them. Don't create a new site, don't use pictures from the internet
and don't invent facts — ask me instead. First, run the site and show it to me.
```

Then just say what you want in your own words — "change the title", "add my photos", "make an About page", "is my site ready to launch?". The assistant knows where everything lives, keeps the Atmos look, proposes a plan before building anything new, and tells you what is still template content.

> **Started in a chat?** Uploading the files to a chat works for questions, but you can't see your site there while you work. Move to the **Code** tab of the Claude app (or Grok Build, or Codex), open the unzipped folder and paste the message above — your site opens live and the assistant follows the template's instructions by itself.

The site first shows grey **"Your photo"** blocks — that's where your own pictures go (the template ships without photos).

---

The sections below are for when you want to do things by hand.

## 1. Run it on your computer

You need **Node.js 20.9 or newer** ([nodejs.org](https://nodejs.org)).

```bash
npm install
npm run dev
```

Open **http://localhost:3000**. Changes show up in the browser as you save.

## 2. Make it yours — with AI (recommended)

Open this folder in your AI coding tool (Claude Code, Grok Build, Codex, Windsurf, …) and just ask in your own words:

- "Change the title on the home page to …"
- "Put the photos from the `my-photos` folder in place"
- "Send waitlist sign-ups to my Formspree form"
- "Add a pricing page"
- "Is my site ready to launch?"

The AI reads `AGENTS.md` and the Atmos skill in `skills/atmos/` first. It knows where every text and picture lives, keeps the Atmos look, proposes a plan before building anything new, and checks the result on phone, tablet and desktop.

## 3. Make it yours — by hand

| What | Where |
|---|---|
| Texts, pictures and links of a section | `src/sections/<section>/content.ts` |
| The waitlist form | `action` in `src/sections/waitlist/content.ts` — the address from a form service you sign up for (Formspree, Basin, Getform, …); until then the button opens the visitor's e-mail app. After signing up, visitors land on the Thanks page |
| The name "Atmos" (wordmark) | `src/sections/navigation/`, `hero/` and `footer/content.ts` |
| Photos | `public/images/` (same names and sizes) |
| Social links | `src/sections/footer/content.ts` and `src/sections/thanks/content.ts` |
| Privacy Policy and Terms | `src/sections/legal/pages/` |
| Colours, fonts, spacing, motion | `src/styles/tokens.css` — the only place with design values (ask your AI: "use my brand colour #… and font …") |
| Page title and description | `metadata` in `src/app/layout.tsx` and in each page under `src/app/` |
| Browser-tab icon | `public/brand/icon-light.png` (light browser themes) and `icon-dark.svg` (dark ones) |
| Link preview image (shown when your link is shared) | `src/app/opengraph-image.jpg` (1200×630) |

## 4. Before you go live

Everything in the template — texts, numbers (the waitlist count, the figures in Global Signals and the app pictures), the team member, e-mail addresses, social profiles, links and the legal texts — is an **example**. Replace it with your own before launch.

**Photos are not included.** The live preview shows them for demonstration only. In this template every photo is a grey placeholder of the size it needs (the faces on the Waitlist page and the team member in the Features picture) — swap in your own. The sky, the sphere, the globe and the app pictures are drawn by the site and stay.

```bash
npm run launch-check
```

lists everything that is still template content and every placeholder still waiting for your photo.

## 5. Publish

The easiest way is [Vercel](https://vercel.com): put the project in your own GitHub repository, sign in to Vercel with your account, import the repository and press Deploy. Any host that runs Next.js works too — there, set the environment variable `NEXT_PUBLIC_SITE_URL` to your site's address (e.g. `https://example.com`) so link previews work (on Vercel this is automatic).

```bash
npm run build   # check that the site builds without errors
```

**After publishing:** connect your own domain (Vercel → Settings → Domains): link previews, the sitemap and each page's main address switch to it by themselves. Add the site to [Google Search Console](https://search.google.com/search-console) and submit `/sitemap.xml`. Code doesn't update itself: about once a month ask your AI assistant to "update the site's dependencies".

## What's inside

```
src/app/          pages (one folder per address)
src/sections/     one folder per section: layout and content.ts
src/components/   shared parts: buttons, tags, icons, the form, the sky, sphere and globe, motion …
src/styles/       tokens.css — all design values
src/fonts/        fonts with their licenses
public/brand/     browser-tab icons
public/images/    photo placeholders (put your photos here, same names and sizes)
skills/atmos/     instructions for AI assistants
scripts/          launch check
```

## License

Free for any number of websites, for yourself and for your clients. Change anything; don't share or resell the template — keep your own copy **private**, and send others here instead. Full terms: [`LICENSE.md`](LICENSE.md).

There is no personal support — your AI assistant and these instructions guide you step by step. Questions about the license: [hello@lunaui.co](mailto:hello@lunaui.co).

Made by [Luna UI](https://lunaui.co).
