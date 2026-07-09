# Backend Auth, Profiles, and CVs

## Implementation Steps

1. **Backend scaffold**
   - Created NestJS app in [`backend/`](../backend/) with Prisma, PostgreSQL schema, JWT auth, and global `/api` prefix
   - Added modules: Auth, Profiles, CVs, Uploads, Public sharing
   - Configured `@nestjs/throttler` for rate limiting and honeypot guard on auth endpoints

2. **Authentication**
   - `POST /api/auth/register` — register with email/password (honeypot + rate limit)
   - `POST /api/auth/login` — login (honeypot + rate limit)
   - `GET /api/auth/me` — current user (JWT)
   - `PATCH /api/auth/change-password` — change password (JWT + honeypot + rate limit)

3. **Profiles and CVs**
   - Profile = `CvData` JSON; CV = `CvData` + `ThemeConfig` JSON
   - CRUD endpoints scoped to authenticated user
   - Quota: max 3 profiles and 3 CVs per user (403 when exceeded)

4. **Profile image upload**
   - `POST /api/uploads/profile-image` — multipart upload (JPEG/PNG/WebP, max 2 MB)
   - `GET /api/uploads/:storageName` — public serve by UUID filename
   - Frontend file picker in [`ProfileFormSection.tsx`](../frontend/src/components/editor/sections/ProfileFormSection.tsx)

5. **Public CV sharing**
   - `POST /api/cvs/:id/share` — enable sharing with 256-bit `base64url` token
   - `DELETE /api/cvs/:id/share` — disable sharing
   - `POST /api/cvs/:id/share/regenerate` — rotate token
   - `GET /api/public/cvs/:shareToken` — public read-only CV (rate limited)
   - Frontend route `/share/:shareToken` — read-only view, no edit controls

6. **Frontend integration**
   - Added API services: `apiClient`, `authService`, `profileService`, `cvApiService`, `uploadService`
   - Refactored `cvService` to load/save by `cvId` via API
   - Added routing: login, register, dashboard, account, CV editor, public share
   - Vite dev proxy forwards `/api` to `http://localhost:3000`

## How to Test

### Prerequisites

1. Install PostgreSQL and create a database (e.g. `cv_db`)
2. Copy environment file:

```bash
cd backend
copy .env.example .env
```

3. Edit `backend/.env` with your `DATABASE_URL` and a strong `JWT_SECRET`

### Start services

```bash
# Terminal 1 — backend
cd backend
npm install
npx prisma migrate dev --name init
npm run start:dev

# Terminal 2 — frontend
cd C:\Projects\CV\frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

### Auth

- [ ] Register a new account at `/register`
- [ ] Confirm redirect to `/dashboard`
- [ ] Logout and login at `/login`
- [ ] Change password at `/account` and login with new password

### Quotas

- [ ] Create 3 profiles — "New profile" button disables on 4th attempt
- [ ] Create 3 CVs — "New CV" button disables on 4th attempt
- [ ] Delete one CV/profile and confirm create works again

### CV editor

- [ ] Open a CV from dashboard
- [ ] Edit content and save — refresh page, changes persist
- [ ] Upload a profile image — preview appears and persists after save

### Public sharing

- [ ] In CV editor, click "Enable public link"
- [ ] Copy link and open in incognito/private window at `/share/{token}`
- [ ] Confirm read-only CV renders (no edit FABs)
- [ ] Regenerate link — old link returns 404, new link works
- [ ] Disable sharing — public link returns 404

### Bot protection

- [ ] Fill hidden honeypot field on register (via devtools) — expect `400 Invalid request`
- [ ] Rapid-fire login attempts (>10/min) — expect `429 Too Many Requests`

### API smoke test (optional)

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"

# Use returned accessToken for authenticated requests
curl http://localhost:3000/api/profiles ^
  -H "Authorization: Bearer YOUR_TOKEN"
```
