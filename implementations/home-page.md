# Home Page

## Implementation Steps

1. **Updated default CV data** in [`data/cvData.ts`](../data/cvData.ts)
   - Name: My Resume
   - Job title: Build your professional CV.
   - Profile intro describing the product
   - Education removed (empty array)
   - Skills: Professional CV, Sharing, Customize, plus recruiter-focused skills
   - Work experience: 2026–Present, First Release V1.0.0 with release notes

2. **Default theme** in [`data/themeConfig.ts`](../data/themeConfig.ts)
   - Template: `modern-two-column` (first template)
   - Background pattern: `light-gray-diagonal`

3. **Demo profile image** in [`data/cvData.ts`](../data/cvData.ts)
   - `createHomePreviewData()` picks a random man/woman image on the server
   - `cvData.profileImage` keeps a stable default for other usages
   - Home page is `force-dynamic` so each reload gets a new server-side random image

4. **Home page** in [`app/page.tsx`](../app/page.tsx)
   - Renders the default CV using `renderTemplate()`
   - Shows Login and Get started links in the top-right corner
   - No longer redirects to `/dashboard`

## How to Test

1. Start the dev server:
   ```bash
   npm run dev
   ```

2. Open `http://localhost:3000`

3. Verify the home page shows:
   - Light gray diagonal background pattern
   - Modern two-column template
   - Name "My Resume" and job title "Build your professional CV."
   - A profile image (randomly either the man or woman demo photo)
   - Profile section with product intro
   - No education section (or empty)
   - Skills with filled ratings (Professional CV 5/5, Sharing 4/5, etc.)
   - Work experience: First Release V1.0.0 (2026–Present)

4. Click **Login** → navigates to `/login`
5. Click **Get started** → navigates to `/register`
