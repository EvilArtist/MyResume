# Next.js Monolith Migration

## Implementation Steps

1. **Scaffolded root Next.js 15 app**
   - Added `package.json`, `next.config.ts`, `tsconfig.json`, Tailwind v4 PostCSS setup
   - Moved Prisma schema to [`prisma/schema.prisma`](../prisma/schema.prisma) with `blobUrl` on `UploadedFile`
   - Added initial migration at [`prisma/migrations/20260709000000_init`](../prisma/migrations/20260709000000_init)

2. **Ported NestJS backend to Route Handlers**
   - Auth, profiles, CVs, public share, and upload APIs under `app/api/**`
   - Business logic in `lib/services/` (auth, profiles, cvs, public)
   - Zod validation in [`lib/validation/schemas.ts`](../lib/validation/schemas.ts)
   - Cookie-based JWT auth via `cv_token` HTTP-only cookie
   - Rate limiting in [`lib/rate-limit.ts`](../lib/rate-limit.ts)
   - Honeypot validation on register/login/change-password

3. **Vercel Blob image storage**
   - Profile uploads via [`lib/storage/blob.ts`](../lib/storage/blob.ts)
   - Returns public CDN URLs stored in `cvData.profileImage`
   - Removed local disk upload serving (`GET /api/uploads/:name`)

4. **Migrated Vite frontend to App Router**
   - Pages: `/login`, `/register`, `/dashboard`, `/account`, `/cv/[id]`, `/share/[shareToken]`
   - Middleware protects `/dashboard`, `/account`, `/cv/*`
   - Copied components, templates, hooks, types, data, utils from `frontend/src/`
   - Updated services for cookie auth (`credentials: 'include'`)

5. **SSR for public CVs**
   - [`app/share/[shareToken]/page.tsx`](../app/share/[shareToken]/page.tsx) server-fetches CV data
   - `generateMetadata()` for Open Graph title/description

6. **Deployment config**
   - [`.env.example`](../.env.example) for required environment variables
   - [`vercel.json`](../vercel.json) with Prisma migrate on build

7. **Retired legacy stack**
   - Removed `frontend/` (Vite) and `backend/` (NestJS) folders

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | Neon PostgreSQL connection string |
| `JWT_SECRET` | Yes | JWT signing secret |
| `JWT_EXPIRES_IN` | No | Token lifetime (default `7d`) |
| `BLOB_READ_WRITE_TOKEN` | Yes (prod) | Vercel Blob storage token |
| `NEXT_PUBLIC_APP_URL` | Yes (prod) | App URL for share links |
| `MAX_PROFILES_PER_USER` | No | Default `3` |
| `MAX_CVS_PER_USER` | No | Default `3` |
| `UPLOAD_MAX_SIZE_MB` | No | Default `2` |

## How to Test

### Local development

1. Copy environment file:
   ```bash
   cp .env.example .env
   ```

2. Set `DATABASE_URL` to a local or Neon PostgreSQL instance.

3. Run migrations:
   ```bash
   npm run prisma:migrate
   ```

4. Start dev server:
   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`

### Auth flow

- Register at `/register` — should redirect to `/dashboard` with cookie set
- Logout from dashboard — should clear cookie and redirect to `/login`
- Visit `/dashboard` while logged out — middleware redirects to `/login`

### CV editor

- Create a CV from dashboard
- Open CV editor at `/cv/[id]`
- Edit sections, save, verify preview updates
- Enable share link, copy URL, open in incognito

### Profile image upload

- In CV editor, upload JPEG/PNG/WebP under 2 MB
- With `BLOB_READ_WRITE_TOKEN` set, returns a Vercel Blob CDN URL
- Image renders in CV template preview

### Public share (SSR)

- Open `/share/[token]` in incognito
- CV should render without client-side loading spinner
- View page source — CV content should be in initial HTML

### Production build

```bash
npm run build
npm start
```

### Vercel deployment

1. Create Vercel project linked to repo
2. Add Neon PostgreSQL integration (sets `DATABASE_URL`)
3. Create Vercel Blob store (sets `BLOB_READ_WRITE_TOKEN`)
4. Set `JWT_SECRET` and `NEXT_PUBLIC_APP_URL`
5. Deploy — `vercel.json` runs `prisma migrate deploy` on build
