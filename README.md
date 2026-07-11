# CV Builder

A full-stack web app for creating, customizing, and sharing professional CVs. Users can pick from multiple built-in templates, tune colors and backgrounds, upload a profile photo, and publish a read-only share link.

Built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **Prisma**, and **PostgreSQL**.

## Features

- **Authentication** — Register, log in, and manage your account with JWT-based sessions
- **Profiles & resumes** — Store reusable profile data and create themed CV documents (up to 3 profiles and 3 CVs per user)
- **Visual editor** — Edit contact info, experience, education, skills, certifications, and theme settings in a drawer-based UI
- **Built-in templates** — Eight responsive templates (two-column sidebar layouts and ATS-friendly single-column designs)
- **Theme customization** — Accent colors, sidebar/header backgrounds, and page backgrounds (solid, pattern, or image)
- **Template gallery** — Browse and preview templates on the home page before signing in
- **Public sharing** — Generate a share token and publish a read-only CV at `/share/[shareToken]`
- **Profile image upload** — Upload JPEG/PNG/WebP images via Vercel Blob storage
- **Custom template SDK** — Load third-party template bundles at runtime (see [`template-sdk/README.md`](template-sdk/README.md))

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| UI | React 19, Tailwind CSS 4, Lucide icons |
| Database | PostgreSQL via Prisma ORM |
| Auth | JWT (jose) + HTTP-only cookies, bcrypt password hashing |
| Validation | Zod |
| File storage | Vercel Blob |
| Deployment | Vercel (see [`vercel.json`](vercel.json)) |

## Prerequisites

- **Node.js** 20+ recommended
- **PostgreSQL** database
- **npm** (or compatible package manager)

For profile image uploads in production, a [Vercel Blob](https://vercel.com/docs/storage/vercel-blob) token is required.

## Getting started

### 1. Clone and install

```bash
git clone <repository-url>
cd CV
npm install
```

### 2. Configure environment

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret for signing access tokens (use a strong value in production) |
| `JWT_EXPIRES_IN` | Token lifetime (default: `7d`) |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token for profile image uploads |
| `NEXT_PUBLIC_APP_URL` | Public app URL (e.g. `http://localhost:3000`) |
| `MAX_PROFILES_PER_USER` | Profile quota per user (default: `3`) |
| `MAX_CVS_PER_USER` | CV quota per user (default: `3`) |
| `UPLOAD_MAX_SIZE_MB` | Max upload size in MB (default: `2`) |

### 3. Set up the database

```bash
npm run prisma:migrate
```

This runs Prisma migrations against your `DATABASE_URL`.

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Generate Prisma client and build for production |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint |
| `npm run prisma:generate` | Regenerate Prisma client |
| `npm run prisma:migrate` | Apply migrations in development |
| `npm run prisma:deploy` | Apply migrations in production |

## Project structure

```
CV/
├── app/                    # Next.js App Router pages and API routes
│   ├── api/                # REST API (auth, profiles, CVs, uploads, public share)
│   ├── resumes/            # Resume list and editor pages
│   └── share/              # Public shared CV view
├── components/             # React UI (editor, auth, navigation, profile, home)
├── contexts/               # React context providers (auth)
├── data/                   # Template registry, theme defaults, sample data
├── hooks/                  # Custom React hooks
├── lib/                    # Auth, Prisma client, services, validation
├── prisma/                 # Database schema and migrations
├── public/                 # Static assets and bundled custom templates
├── templates/              # Built-in CV template components
├── template-sdk/           # SDK for authoring third-party templates
├── types/                  # Shared TypeScript types (CvData, ThemeConfig, etc.)
└── implementations/        # Feature implementation notes and test guides
```

## Built-in templates

| ID | Name | Style |
| --- | --- | --- |
| `modern-two-column` | Modern two column | Two-column, modern |
| `peach-sidebar` | Peach sidebar | Two-column sidebar |
| `yellow-sidebar` | Yellow sidebar | Two-column sidebar |
| `green-sidebar` | Green sidebar | Two-column sidebar |
| `golden-charcoal` | Golden charcoal | Two-column sidebar, modern |
| `slate-gold` | Slate gold | Two-column sidebar, modern |
| `classic-single-column` | Classic single column | Single-column, ATS-friendly |
| `decker` | Decker | Single-column, ATS-friendly |

Templates are registered in [`data/registerTemplates.ts`](data/registerTemplates.ts) and rendered through the shared [`templateRegister`](data/templateRegister.ts) registry.

## Custom templates

Third-party templates can be built as JavaScript bundles that register with `window.templateRegister` at runtime. The host app exposes `window.React` and `window.templateRegister` via [`components/ExposeRegistries.tsx`](components/ExposeRegistries.tsx).

See [`template-sdk/README.md`](template-sdk/README.md) for:

- Local dev server and build commands
- How to register a template and metadata
- Loading a bundle from the resume **Template Config** tab

Quick start:

```bash
cd template-sdk
npm install
npm run dev    # serves bundle at http://localhost:3001/custom-template.js
```

## API overview

All API routes live under `/api`.

| Endpoint | Method | Auth | Description |
| --- | --- | --- | --- |
| `/api/auth/register` | POST | — | Create account |
| `/api/auth/login` | POST | — | Sign in |
| `/api/auth/logout` | POST | — | Sign out |
| `/api/auth/me` | GET | ✓ | Current user |
| `/api/auth/change-password` | PATCH | ✓ | Change password |
| `/api/profiles` | GET, POST | ✓ | List / create profiles |
| `/api/profiles/[id]` | GET, PATCH, DELETE | ✓ | Profile CRUD |
| `/api/cvs` | GET, POST | ✓ | List / create CVs |
| `/api/cvs/[id]` | GET, PATCH, DELETE | ✓ | CV CRUD |
| `/api/cvs/[id]/share` | POST, DELETE | ✓ | Enable / disable sharing |
| `/api/cvs/[id]/share/regenerate` | POST | ✓ | Rotate share token |
| `/api/public/cvs/[shareToken]` | GET | — | Public read-only CV |
| `/api/uploads/profile-image` | POST | ✓ | Upload profile photo |

Protected pages (`/resumes`, legacy `/cv`) require a valid session cookie. Unauthenticated users are redirected to `/?auth=login`.

## Data model

- **User** — Account with email and hashed password
- **Profile** — Reusable `CvData` JSON (name, contact, experience, etc.)
- **Cv** — A themed resume: `CvData` + `ThemeConfig`, optionally linked to a profile
- **UploadedFile** — Metadata for profile images stored in Vercel Blob

See [`prisma/schema.prisma`](prisma/schema.prisma) for the full schema.

## Deployment

The project is configured for [Vercel](https://vercel.com):

1. Connect the repository to Vercel
2. Set environment variables from `.env.example`
3. Provision a PostgreSQL database (e.g. Vercel Postgres or Neon)
4. Deploy — the build runs `prisma generate`, `prisma migrate deploy`, and `next build` (see [`vercel.json`](vercel.json))

Ensure `JWT_SECRET` and `BLOB_READ_WRITE_TOKEN` are set in the Vercel project settings.

## License

Private project.
