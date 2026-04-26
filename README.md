# BedQuiz

A short Next.js quiz about sleep. Built to deploy on Vercel out of the box.

## Local development

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Deploy to Vercel

The simplest path:

1. Push this repo to GitHub (already done if you're reading this on GitHub).
2. Go to https://vercel.com/new and import the `bedquiz` repo.
3. Accept the defaults (Vercel auto-detects Next.js — no env vars or build config needed).
4. Click **Deploy**.

Or via CLI:

```bash
npm i -g vercel
vercel        # first deploy (creates the project)
vercel --prod # promote to production
```

No `vercel.json` is needed — Next.js is zero-config on Vercel.
