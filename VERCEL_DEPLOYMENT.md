# Vercel deployment checklist

## 1. Push the project to GitHub

```bash
git init
git add .
git commit -m "Prepare PLG ecosystem presentation for Vercel"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

## 2. Import to Vercel

1. Go to Vercel.
2. Choose **Add New → Project**.
3. Import the GitHub repository.
4. Vercel should automatically detect **Next.js**.
5. Use the default settings.

## 3. Environment variables

The presentation works without Redis. Analytics will be empty unless these are configured:

```txt
UPSTASH_REDIS_REST_URL=...
UPSTASH_REDIS_REST_TOKEN=...
```

Add them in:

```txt
Vercel Project → Settings → Environment Variables
```

Then redeploy.

## 4. Local test before deployment

```bash
npm install
npm run build
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Login routes

```txt
/login → ecosystem
/kometa/login → brno
/analytics/login → separate analytics password from project owner
```

## Notes

- Node.js 20+ is required. Node 22 LTS is recommended.
- `.env.local` is intentionally not included in the ZIP.
- `.env.example` is included as a safe template.
- Redis is now optional, so missing Upstash variables should not break the Vercel build.
