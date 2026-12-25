# Heng Jing Yu — portfolio

Personal portfolio of Heng Jing Yu, a Computer Science (Information Systems) student at the
University of Malaya focusing on backend development (Java, Spring Boot, Redis, RabbitMQ,
high-concurrency systems).

**Live site:** https://portfolio-jing-yu.vercel.app/

## What it does

One scrolling page that shows everything without clicking through anything:

- **Hero:** name, a one-line focus, Resume / GitHub / LinkedIn, and a row with role, location,
  status and my local time. Beside the name, a simplified animated run of Blueprint Seckill:
  requests pass the rate limiter, Redis and RabbitMQ until the stock is sold out.
- **01 Selected work:** Blueprint Seckill with its key numbers and a four-layer request path
  drawn in code, then JERAT (4th place, National Agentic AI Challenge 2026) and smaller projects.
- **02 About · 03 Experience · 04 Skills · 05 Education & Certifications**
- **06 Contact:** email and links. "Leave a message" opens a tear-off ticket: tearing off the
  stub sends me a message (your email + optional text + a rating). There is also a plain
  "send without tearing" button.
- The top bar marks the section you are reading. At 900px wide or less it folds into a Menu panel.
- Works from 320px phones up, by keyboard, and with reduced motion turned on.

## Design

Swiss grid for structure, a quiet warm-dark palette, and glass only for things that float
(top bar, menu, ticket, featured project). One accent colour, a signal red, is kept for small
markers. All colours, type sizes, spacing and motion come from the tokens in `src/App.css`
(`:root`).

## Tech stack

- [Vite](https://vitejs.dev) 5 + [React](https://react.dev) 18
- [Motion](https://motion.dev) for the ticket animation
- Fonts: Inter, Inter Tight and JetBrains Mono via [Fontsource](https://fontsource.org)
- Icons: [Hugeicons](https://hugeicons.com) (arrows, rating) and [Simple Icons](https://simpleicons.org) (tech logos)
- Messages: [Web3Forms](https://web3forms.com)
- Hosting: [Vercel](https://vercel.com)

## Run it

```bash
npm install
npm run dev
```

Open the address that Vite prints (usually http://localhost:5173).

Other scripts: `npm run build` (production build into `dist/`) and `npm run preview`
(serve that build locally).

## Project structure

```
public/
  CV_HENG_JING_YU.pdf   the CV behind every "Resume" link
  favicon.svg
  og.png                the preview image when the link is shared
src/
  data/portfolio.js     ALL visible content: profile, hero, and each section of the page
  data/logos.js         tech logos shown in the footer logo loop
  App.jsx / App.css     page layout and global styles (design tokens in :root)
  components/           one .jsx + .css per component
    reactbits/          TearTicket and PeekRating from React Bits
  lib/sendMessage.js    sends the ticket message through Web3Forms
```

## Edit the content

Everything visitors read is in **`src/data/portfolio.js`**: contact details, the hero, and the
text of every section. You normally never need to touch the components.

- `showPhone: false` hides the phone number everywhere.
- To update the CV, replace `public/CV_HENG_JING_YU.pdf` with a file of the same name (or change
  `resume` in the data file).

## Make the ticket really send messages

The torn stub sends its message through [Web3Forms](https://web3forms.com), a free
form-to-email service (no server needed).

1. On web3forms.com enter your email address. They send you an **access key**.
2. For local testing: copy `.env.example` to `.env` and paste the key after `VITE_WEB3FORMS_KEY=`.
3. On Vercel: open the project, go to **Settings → Environment Variables**, add
   `VITE_WEB3FORMS_KEY` with the same key, then redeploy. (Vite puts the key into the build, so
   a change only takes effect after a new deployment.)

Without a key, `npm run dev` runs in demo mode (the animation works, nothing is sent), and the
deployed site shows a friendly error with my email address instead.

The access key is not a secret (it is visible in the browser by design), but Web3Forms lets you
restrict it to your domain and add spam protection in its dashboard.

## Deploy

The site is deployed on Vercel from this GitHub repository (framework preset: Vite). To set it
up from scratch: push the repo to GitHub, import it in Vercel, add the environment variable
above, and deploy.

## Credits and art

- The favicon is an original drawing made for this site.
- Fonts (Fontsource) and icons (Hugeicons, Simple Icons) are open-source packages; the tech logos
  are trademarks of their respective owners.
- `TearTicket` and `PeekRating` come from [React Bits](https://reactbits.dev). They live in
  `src/components/reactbits/` and are unchanged. Check the React Bits license before reusing them.
