# CV Website Setup

## Implementation Steps

1. **Project scaffold**
   - Created a Vite + React + TypeScript app in `C:\Projects\CV\frontend`
   - Installed Tailwind CSS v4 (`@tailwindcss/vite`), React, and `lucide-react`

2. **Data layer**
   - Added typed models in [`src/types/cv.ts`](../frontend/src/types/cv.ts)
   - Added hardcoded CV content in [`src/data/cvData.ts`](../frontend/src/data/cvData.ts)
   - Added hardcoded theme settings in [`src/data/themeConfig.ts`](../frontend/src/data/themeConfig.ts)

3. **Service stub**
   - Added [`src/services/cvService.ts`](../frontend/src/services/cvService.ts) to return hardcoded data via async functions
   - Added [`src/hooks/useCvData.ts`](../frontend/src/hooks/useCvData.ts) to load CV data and theme config

4. **Template system**
   - Added template registry in [`src/templates/index.tsx`](../frontend/src/templates/index.tsx)
   - Implemented `modern-two-column` template matching the provided design

5. **UI components**
   - Header with name block and dark contact panel
   - Sidebar with profile, education, and skill ratings
   - Work experience timeline with date markers and bullet highlights

6. **App wiring**
   - [`src/App.tsx`](../frontend/src/App.tsx) loads data through the hook and renders the selected template
   - [`src/index.css`](../frontend/src/index.css) defines Tailwind and CSS theme variables

## How to Test

### Run locally

```bash
cd C:\Projects\CV\frontend
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Verify layout

- Confirm the page shows a centered CV card on a light gray background
- Confirm the header contains the name/title on the left and a dark contact panel on the right
- Confirm the left sidebar shows Profile, Education, and Skills
- Confirm the right column shows Work Experience with timeline markers

### Verify hardcoded data

Edit [`src/data/cvData.ts`](../frontend/src/data/cvData.ts) and refresh the page. Updated content should appear without changing components.

### Verify theme background

Edit [`src/data/themeConfig.ts`](../frontend/src/data/themeConfig.ts):

```typescript
// Solid color
pageBackground: { type: 'solid', color: '#dbeafe' },

// Background image
pageBackground: { type: 'image', imageSrc: '/background.jpg' },

// Pattern
pageBackground: { type: 'pattern', pattern: 'light-gray-diagonal' },
// or: { type: 'pattern', pattern: 'brown-eggs' },
```

Refresh the page and confirm the background and accent colors update.

### Verify responsive behavior

Resize the browser to mobile width. The sidebar should stack above the work experience section.

### Verify production build

```bash
npm run build
npm run preview
```

Confirm the build completes successfully and the preview renders the CV correctly.

### Verify print layout

Open browser print preview. The CV should print on a white background without the outer page padding/shadow.

## Future Backend Integration

Replace the implementations in [`src/services/cvService.ts`](../frontend/src/services/cvService.ts) with API calls:

```typescript
export async function getCvData(): Promise<CvData> {
  const response = await fetch('/api/cv');
  return response.json();
}
```

Keep the same `CvData` and `ThemeConfig` response shapes so the UI does not need changes.

## Future Template Switching

1. Add a new template component under `frontend/src/templates/<template-name>/`
2. Register it in [`src/templates/index.tsx`](../frontend/src/templates/index.tsx)
3. Extend `TemplateId` in [`src/types/cv.ts`](../frontend/src/types/cv.ts)
4. Set `templateId` in theme config or backend response
