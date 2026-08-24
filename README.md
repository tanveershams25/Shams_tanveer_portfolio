# Shams Tanveer — Portfolio

Next.js 14 + TypeScript + Tailwind + Framer Motion + React Three Fiber.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Deploy by pushing to GitHub and importing the repo at
[vercel.com/new](https://vercel.com/new) — zero config needed.

## Where everything lives

All real content is separated from presentation, in `/data`:

| File | Contains |
|---|---|
| `data/site.ts` | Name, headline, email, GitHub/LinkedIn, resume path |
| `data/about.ts` | About paragraph, objective, timeline |
| `data/skills.ts` | Skill categories |
| `data/projects.ts` | All 6 featured projects |
| `data/vlsi.ts` | RTL→GDSII flow stages + signoff metrics |
| `data/experience.ts` | Internships / programs |
| `data/achievements.ts` | Certifications / achievements |

Edit these files only — you shouldn't need to touch `/components` unless you want
to change layout or behavior.

## Things still marked TODO — fill these in before you ship

- [x] **Resume**: `public/resume.pdf` is in place (generated one-page resume). `public/README.txt` can be deleted.
- [x] **`data/projects.ts`**: real description/contribution/metrics filled for all 9 projects; `githubUrl` set for OpenGenius, Prepare Buddy, and Tx_Rx; `documentUrl` set for Drip 2 Sip, Air Quality, Smart Agriculture, Fire Bot, and the Wearable AI project.
- [x] **`data/vlsi.ts`**: real signoff numbers filled in (147.06 MHz max freq, +10.71 ns setup slack, 50.30% utilization, 0.70 aspect ratio).
- [x] **`data/experience.ts`**: real dates and descriptions filled in for all 3 programs.
- [x] **`data/achievements.ts`**: real certifications filled in, each linked to its certificate file.
- [x] **`data/about.ts`**: real bio paragraph and 2022–2026 timeline filled in (edit further any time — it's plain text).
- [x] **Project screenshots**: removed from the cards — `ProjectCard.tsx` no longer renders an image. The `screenshotUrl` field is still on the `Project` type/data for reversibility, but nothing reads it. Delete the images in `/public/projects/` any time if you want them gone entirely.
- [x] **`app/layout.tsx`**: `metadataBase` set to a Vercel-style placeholder (`https://shams-tanveer-portfolio.vercel.app`) — update to your actual Vercel project URL after first deploy (Vercel assigns this automatically; check the dashboard), or swap in a custom domain later.
- [x] **Project card flip (touch)**: tapping a card flips it to the back; tapping the back **anywhere except the document icon** flips it back to the front. Only tapping the icon button opens the document (new tab). Each face's hit-testing is now gated by `pointerEvents` off the `isFlipped` state, so the hidden face never intercepts taps — fixes the mobile bug where any tap on the back both opened the link and flipped the card.

## Notes on a few components

- **GitHub activity** (`components/GithubActivity.tsx`) fetches your repos and
  contribution graph live from the GitHub API / ghchart.rshah.org at request time —
  no setup needed beyond `githubUsername` in `data/site.ts` already being correct.
- **Contact form** currently hands off to a `mailto:` link (zero backend required).
  To collect submissions directly, wire the `handleSubmit` function in
  `components/Contact.tsx` to a form service (Formspree, Resend, etc.).
- **Design tokens** (colors, fonts, animation keyframes) are centralized in
  `tailwind.config.ts` under a "PCB schematic" naming scheme (`board`, `signal`,
  `ink`) — change the palette there and it propagates everywhere.
