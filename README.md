# Ayansh GreenCare website

Next.js website for Ayansh GreenCare, Kadi, Gujarat.

## Run locally

Needs Node.js 20.9 or newer.

    npm install
    npm run dev

Open http://localhost:3000

## Edit

- Phone, services, questions and gallery text: `lib/site.ts`
- Photos: replace files in `public/images` and keep the same names
- Colours and layout: `app/globals.css`

## Build

    npm run build

The finished site is written to `out/`. To check it: `npm run preview`.

## Publish on Cloudflare Pages

1. Push this repository to GitHub.
2. In the Cloudflare dashboard, create a Pages project and connect the repository.
3. Framework preset: Next.js (Static HTML Export). Build command: `npm run build`. Output directory: `out`.
4. After the first deploy, add the environment variable `NEXT_PUBLIC_SITE_URL` with the live address, then redeploy.

Every later push to `main` updates the live site.
