# The AI-Native CMO — Landing Page

A production-quality marketing landing page for the book **The AI-Native CMO: A Guide for Marketing Leaders in the Post-AI World** by **Al Sefati**. The page sells the reader on the book and captures emails for a launch waitlist.

Built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS v3**.

## Sections

- **Nav** — sticky, with anchor links and a persistent "Join the waitlist" CTA
- **Hero** — headline, subhead, email capture, and a pure-CSS 3D book cover mockup
- **The Shift** — how AI upended demand gen, content, analytics, and the CMO mandate
- **What You'll Learn** — 6-item feature grid with icons
- **Inside the Book** — 10 chapter titles with teasers
- **About the Author** — bio for Al Sefati
- **Testimonials** — 3 placeholder endorsement cards
- **Waitlist CTA** — repeated closing call to action
- **FAQ** — 6 Q&As
- **Footer** — book info, placeholder social links, "Built by Clarity Digital Agency"

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run Next.js ESLint
```

## Configuration

### Google Analytics

Analytics is gated behind an environment variable and only loads when it's set.
Add it to a local `.env.local` file or your Vercel project settings:

```bash
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

The `<Script>` tags in `app/layout.tsx` load Google Analytics only when
`NEXT_PUBLIC_GA_ID` is present.

### Wire up the email form

The waitlist form (`components/WaitlistForm.tsx`) is **front-end only**. On
submit it currently `console.log`s the email and shows a success state. To
connect it to a real provider, find this line:

```ts
// TODO: wire to email provider (ConvertKit/Mailchimp/etc.)
```

Replace the `console.log` / simulated delay with a `fetch` to your provider's
API (ConvertKit, Mailchimp, Beehiiv, etc.) or to a Next.js Route Handler you
add under `app/api/`.

## Placeholders to replace before launch

- **Testimonials** (`components/Testimonials.tsx`) — placeholder quotes with
  `[Name]` / `[Company]`; swap in real, approved endorsements.
- **Launch date** — currently shown as "Coming soon" in the Hero and FAQ.
- **Author headshot** (`components/AboutAuthor.tsx`) — an "AS" initials block
  stands in for a real photo.
- **Social links** (`components/Footer.tsx`) — X and LinkedIn point to `#`.
- **Email provider** — see "Wire up the email form" above.
- **`NEXT_PUBLIC_GA_ID`** — set for analytics.
- **Open Graph / metadata URL** (`app/layout.tsx`) — update `siteUrl` and add a
  real social share image if desired.

## Notes

- The book cover in the hero is **pure CSS** (a styled, perspective-transformed
  div). No external image assets are required.
- Fonts are loaded via `next/font` (Inter for body, Fraunces for headings).

## Deploy to Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. In [Vercel](https://vercel.com/new), import the repository. Framework preset
   is detected automatically as **Next.js** — no build config needed.
3. Under **Project Settings → Environment Variables**, add
   `NEXT_PUBLIC_GA_ID` (optional) for analytics.
4. Deploy. Vercel runs `npm run build` and serves the app.

You can also deploy from the CLI:

```bash
npm i -g vercel
vercel
```
