# Muhammad Fahad — AI Engineer Portfolio

A Next.js App Router portfolio for Engr. Muhammad Fahad: AI/ML and full-stack
AI engineering, Microsoft Azure AI Fundamentals and Huawei HCIA-AI certified.

## Stack

- Next.js 14 (App Router, ISR, Route Handlers)
- React + TypeScript
- Tailwind CSS
- `react-markdown` + `remark-gfm` + `rehype-highlight` for README rendering
- Lucide icons, React Three Fiber robot assistant (client-only)

## Development

```bash
npm install
cp .env.example .env.local   # optional, fill in the values you need
npm run dev
```

## Production build

```bash
npm run build
npm start
```

## Automatic GitHub sync

- `lib/github.ts` fetches public repositories from
  `https://api.github.com/users/basharatfahad54-del/repos` with
  `revalidate: 3600` and the `github` cache tag.
- Repository READMEs are fetched with the same one-hour ISR window.
- Every card links to `/projects/[slug]`, where `slug` is the GitHub repository
  name. New repositories are generated on demand after deployment.
- Add `GITHUB_TOKEN` in Vercel environment variables to avoid the unauthenticated
  API rate limit.

### Webhook setup on Vercel

1. Set `REVALIDATE_SECRET` (and optionally `GITHUB_WEBHOOK_SECRET`) in Vercel.
2. In the GitHub repository, add a webhook pointing to
   `https://<your-domain>/api/revalidate`.
3. Set the webhook secret to the same `GITHUB_WEBHOOK_SECRET` value if used.
4. Send the revalidate secret with the request using one of:
   - `Authorization: Bearer <REVALIDATE_SECRET>`
   - `x-revalidate-secret: <REVALIDATE_SECRET>`
   - Query string: `?secret=<REVALIDATE_SECRET>`

GitHub webhook payloads include `repository.name`; the endpoint revalidates the
matching case study plus the home page, sitemap and all GitHub-tagged data.

Manual refresh:

```bash
curl -X POST https://<your-domain>/api/revalidate \
  -H "Authorization: Bearer $REVALIDATE_SECRET"
```

## Transparent portrait

The hero uses `public/profile-transparent.png`, generated from
`public/fahad-portrait.jpg`:

```bash
npm run image:transparent
```

The script (`scripts/remove_white_bg.py`, Pillow only) flood-fills the white
studio background and feathers the edge alpha.
