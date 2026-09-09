# cowebtech.ca

Marketing/portfolio site for Coweb Technologies Inc. (Matthew Cowell) — a React + Vite + TypeScript + Tailwind SPA.

## Development

```
npm install
npm run dev
```

## Contact form

The contact form posts to the existing [Twitcher API](https://github.com/mcowell/twitcher) (`POST /contact`) rather than a
dedicated backend for this site — it already runs on Render and already has a Fastmail-based mailer, so this avoids paying for a
second always-on service. See that repo's README ("Contact form forwarding for other static sites") for the API-side setup.

Set `VITE_CONTACT_API_URL` at build time to the deployed API's `/contact` URL. Use `.env.example` as a template and replace its placeholder domain.

## Deployment (Render)

Static Site only (free) — root directory `/`, build command `npm run build`, publish directory `dist`, with `VITE_CONTACT_API_URL`
set to your deployed API's `/contact` URL as a build-time environment variable. Point your custom-domain DNS records at the static site per Render's instructions.

> Note: Render's free Static Site tier has no non-commercial-use restriction (unlike Vercel's Hobby plan), so this costs $0/month.

## Content

Site copy lives in `src/content/` (`profile.ts`, `projects.ts`, `skills.ts`) as plain TypeScript data — edit there rather than in the components.
