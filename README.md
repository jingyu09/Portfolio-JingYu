# Heng Jing Yu — interactive portfolio

Personal portfolio of Heng Jing Yu, a Computer Science (Information Systems) student at the
University of Malaya focusing on backend development (Java, Spring Boot, Redis, RabbitMQ,
high-concurrency systems).

**Live site:** https://portfolio-jing-yu.vercel.app/

## What it does

- **Desktop:** open each card in the carousel to collect five items for the workbench. When all
  five are collected, a "Craft the ticket!" button appears. The crafted ticket shows my contact
  details, and tearing off the stub sends me a message (email + optional text + rating).
- **Quick read** (top right) shows everything as plain text, so nobody has to play the game to
  find the information.
- **Phone (≤ 640px):** the same content as one long scrolling page.
- A short intro animation plays once per browser session (click or press any key to skip).

## Tech stack

- [Vite](https://vitejs.dev) 5 + [React](https://react.dev) 18
- [Motion](https://motion.dev) for the ticket animation
- Fonts: Inter, Inter Tight, Instrument Serif and JetBrains Mono via [Fontsource](https://fontsource.org)
- Icons: [Hugeicons](https://hugeicons.com) (rating) and [Simple Icons](https://simpleicons.org) (tech logos)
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
  bg.jpg                background photo (falls back to a gradient if missing)
  favicon.svg
src/
  data/portfolio.js     ALL visible content: profile, contact details, the five sections
  data/logos.js         tech logos shown in the logo loop
  App.jsx / App.css     page layout and global styles (colour and font variables in :root)
  components/           one .jsx + .css per component
    reactbits/          TearTicket and PeekRating from React Bits
  lib/sendMessage.js    sends the ticket message through Web3Forms
```

## Edit the content

Everything visitors read is in **`src/data/portfolio.js`**: contact details, the five cards,
and the text inside them. You normally never need to touch the components.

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
- The crafting idea is a playful nod to sandbox games. This is a personal project, uses no game
  assets, and is not affiliated with Mojang or Microsoft.
