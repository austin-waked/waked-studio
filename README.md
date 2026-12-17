# WAKED® Studio — Official Agency Website

Full-stack bilingual (**English LTR + Arabic RTL**) Next.js website for **WAKED® Studio** (Creative, E-Commerce, Commercial VFX & AI Solutions), built to deploy cleanly on **Vercel**.

## Quick Editing Guide

- **Contact Info, WhatsApp, Cal.com & Socials**: Edit `src/data/site.ts`
- **Portfolio Projects & Case Studies**: Edit `src/data/projects.ts` (drop new images into `public/images/`)
- **All English & Arabic Copy**: Edit `src/data/translations.ts`

## Local Development

```bash
npm install
npm run dev
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Optional Environment Variables in Vercel:
   - `NEXT_PUBLIC_SITE_URL`: Your custom domain (e.g. `https://wakedstudio.com`) for OpenGraph previews.
   - `RESEND_API_KEY`: Enables instant email notifications to `austinwaked@gmail.com` whenever someone submits the Contact Brief form.
   - `CONTACT_WEBHOOK_URL`: Optional n8n / Make / Telegram / Slack webhook URL for instant lead alerts.
4. Connect your custom domain under **Project Settings → Domains**.
