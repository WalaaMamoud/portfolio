# Walaa Mahmoud — portfolio

Next.js (App Router) + React + TypeScript + Tailwind CSS.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export into ./out
```

`next.config.mjs` sets `output: 'export'`, so `npm run build` produces a plain
static site in `out/` that can be dropped on any host (Hostinger, Surge, Vercel).

## Contact form: where her email goes

The form sends through Web3Forms, which forwards every message to one inbox.
One value to set:

1. Open https://web3forms.com, type the email address that should receive the
   messages, and press send. The access key arrives in that inbox. No account.
2. In this project folder (the one with package.json) create a file named
   `.env.local` and put one line in it:

   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=paste-the-key-here
   ```

3. Run `npm run build` again. The key is baked in at build time, so the site has
   to be rebuilt and re-uploaded after the key changes.

Until the key is set the form shows a clear "not connected" message and offers
WhatsApp instead.

## Placeholders to replace

In `components/Footer.tsx`:

- line 13: GitHub link (`https://github.com/`)
- line 14: LinkedIn link (`https://linkedin.com/in/`)
- line 16: email (`mailto:your.email@example.com`)
- line 22: the small note that says the links are placeholders. Delete that line
  once they are real.

## Structure

- `app/` — layout, page, global design layer (`globals.css`)
- `components/` — one component per section, plus `SiteEffects` which mounts the
  behaviour layer
- `lib/site.js` — the behaviour layer (theme, butterflies canvas, reveals,
  Selected work scroller, contact form, back-to-top), ported from the static build
- `public/assets` — images and fonts

Tailwind is configured with the palette and fonts from `globals.css` as design
tokens. The bespoke visual layer stays in `globals.css`; preflight is off so the
hand-built layout keeps its own heading metrics.
