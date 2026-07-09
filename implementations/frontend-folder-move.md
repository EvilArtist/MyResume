# Frontend Folder Restructure

## Implementation Steps

1. Created `frontend/` directory at project root.
2. Moved frontend app files into `frontend/`:
   - `src/`
   - `public/`
   - `index.html`
   - `package.json`
   - `package-lock.json`
   - `vite.config.ts`
   - `tsconfig.json`
   - `dist/`
   - `node_modules/`
3. Updated `.gitignore` to ignore `frontend/node_modules` and `frontend/dist`.
4. Updated implementation docs to reference `frontend/src/` paths and `cd C:\Projects\CV\frontend` for dev commands.

## Project layout

```
C:\Projects\CV\
├── backend/          # NestJS API
├── frontend/         # Vite + React SPA
├── implementations/  # Feature docs
└── .gitignore
```

## How to Test

```bash
# Frontend
cd C:\Projects\CV\frontend
npm run dev

# Backend (separate terminal)
cd C:\Projects\CV\backend
npm run start:dev
```

- [ ] Frontend dev server starts at `http://localhost:5173`
- [ ] `npm run build` succeeds in `frontend/`
- [ ] API proxy still forwards `/api` to `http://localhost:3000`
