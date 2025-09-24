# Ayush Ranjan - Portfolio (Monorepo)

Monorepo with `frontend` (Next.js + Tailwind) and `backend` (Express + Serverless API) ready for Vercel.

## Local Development

1. Install dependencies from the repo root:

```
npm install
```

2. Run both apps together:

```
npm run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:4000 (during dev)

During local dev, API requests from the frontend are proxied to the backend via Next.js rewrites.

## Deployment (Vercel)

- Root `vercel.json` routes `/api/*` to `backend/api/*` and everything else to `frontend`.
- Connect the repo to Vercel; it will detect and build both.

## Endpoints

- `GET /api/skills`
- `GET /api/projects`
- `GET /api/education`
- `GET /api/experience`

## Scripts

- `npm run dev` – runs frontend and backend concurrently
- `npm run build` – builds both
- `npm start` – starts frontend SSR server
