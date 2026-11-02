# Boulder Best Friend

Personal dog sitting, walks, daycare, and overnight care with Leo Helzberg in Boulder, Colorado.

Website: https://boulderbestfriend.com

## Why I built it

I wanted to turn my dog-care experience into a clear, approachable website for local clients. The project brings together service information, personal photos, a way to ask about care, and a private place to review those inquiries.

It is also an example of how I use AI tools to turn an idea into a working application. I directed the business concept, content, and design, supplied the personal material, and used AI assistance for implementation.

## Project decisions

- Keep the public experience simple: understand the care, meet the sitter, then ask about dates.
- Save inquiries on the server so they survive across devices and browser sessions.
- Restrict inquiry access on the server, rather than relying on a hidden page URL.
- Link to current Rover rates instead of maintaining a second, potentially stale price list.
- Treat a form submission as an inquiry, with availability and pricing confirmed before a booking.

## Features

- Responsive website built around real photos and Leo's pet-care experience
- Service descriptions, about section, FAQs, and Rover profile links
- Inquiry form with server-side validation, date checks, honeypot, and per-email submission limits
- Persistent inquiries stored in Cloudflare D1
- Private inquiry inbox with server-side owner authorization
- Privacy page and accessible form labels

## Technology

React 19, TypeScript, Vinext, Vite, Cloudflare Workers, D1, and Drizzle ORM.

## Run locally

Requires Node.js 22.13 or newer and pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

For the D1-backed inquiry form, build once and apply the schema to the local database:

```sh
pnpm build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_uneven_midnight.sql
```

## Project structure

- `app/page.tsx`: homepage
- `app/globals.css`: responsive design
- `app/contact-form.tsx`: inquiry form
- `app/api/inquiries/route.ts`: submission validation and persistence
- `app/inquiries/page.tsx`: protected owner inbox
- `app/privacy/page.tsx`: privacy information
- `db/` and `drizzle/`: database schema and migration
- `public/`: site images and favicon

## Hosting and current status

Hosted through ChatGPT Sites, with deployment configuration in `.openai/hosting.json`. GitHub is a source-code copy; pushing to this repository does not automatically publish the hosted website.

The inquiry form saves requests to the private inbox. Zoho email notifications are not connected yet. The site was initially deployed with owner-only access; access is managed separately from repository visibility.

## Validation

The production build and TypeScript checks passed. A local browser submission was checked against the D1 database to confirm that the form persisted the request. The private hosted inquiry inbox was also checked after deployment.

## Credits

Created by Leo Helzberg with AI-assisted development. Site copy and photos draw from his Rover profile and supplied photographs. Personal photos remain the owner's property.
