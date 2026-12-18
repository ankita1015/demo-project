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

## Publish on Cloudflare

1. Push this repository to GitHub.
2. In the Cloudflare dashboard, open Workers & Pages and import the repository.
3. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
4. After the first deploy, add the build variable `NEXT_PUBLIC_SITE_URL` with the live address, then redeploy.

`wrangler.jsonc` tells Cloudflare to serve the static files in `out/`. Its `name` must match the
project name in the Cloudflare dashboard.

Every later push to `main` updates the live site.
