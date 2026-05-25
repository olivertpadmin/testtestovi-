# PLG Ecosystem Presentation

Next.js presentation web app prepared for local development and Vercel deployment.

## Requirements

- Node.js 20+
- Node.js 22 LTS recommended
- VS Code recommended

## Local development

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Build test

```bash
npm run build
```

## Environment variables

Create `.env.local` in the project root only if you want analytics storage:

```txt
UPSTASH_REDIS_REST_URL=...
UPSTASH_REDIS_REST_TOKEN=...
```

Without these variables, the presentation still runs. Analytics will be empty.

A safe template is included in `.env.example`.

## Vercel deployment

1. Push this folder to GitHub.
2. Import the repo in Vercel.
3. Vercel should auto-detect Next.js.
4. Add the Upstash environment variables only if analytics should work.
5. Deploy.

More detailed steps are in `VERCEL_DEPLOYMENT.md`.

## Login routes

```txt
/login → ecosystem
/kometa/login → brno
/analytics/login → separate analytics password
```

## Important files

```txt
src/app/page.tsx                    Main presentation
src/app/kometa/page.tsx             Kometa presentation
src/app/analytics/page.tsx          Analytics dashboard
src/lib/redis.ts                    Redis / analytics adapter
.env.example                        Safe environment template
vercel.json                         Vercel project settings
.nvmrc                              Recommended Node version
```
