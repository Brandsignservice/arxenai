# ARXEN AI Systems

Infrastructure for intelligence. The ARXEN agency website: a Vite + React site deployed on Vercel.

## Pages

`/` · `/services` · `/approach` · `/intelligence` · `/about` · `/contact` · `/pay`

All copy, contact details, social links and the payment settings live in `src/content.js`.

## Develop

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

## Deploy

Vercel builds the site with `npm run build` and serves `dist/`. `vercel.json` sends every path to `index.html` so pages such as `/pay` open directly.
