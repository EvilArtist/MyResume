# Bottom Navigation Bar

## Implementation Steps

1. **Created `BottomNavBar` component** in [`components/navigation/BottomNavBar.tsx`](../components/navigation/BottomNavBar.tsx)
   - Pill-shaped container with circular ends (`rounded-full`)
   - Nav bar uses `w-max` so width fits its items; capped at `max-w-[calc(100vw-2rem)]` with horizontal scroll when needed
   - Each item is `shrink-0` with horizontal padding (`px-4` default, `px-3` compact); desktop min width `104px`
   - Frosted glass styling: `rgba(255, 255, 255, 0.45)` background with `backdrop-filter: blur(20px) saturate(80%)`
   - Fixed at bottom center, hidden on print
   - Supports link items (`href`) and action items (`onClick`)
   - Nav item text color set to `#000000`

2. **Guest home page** ([`app/page.tsx`](../app/page.tsx))
   - Replaced top-right Login / Get started links with bottom nav
   - Items: **Login** | **Register**

3. **User dashboard** ([`app/dashboard/page.tsx`](../app/dashboard/page.tsx))
   - Added bottom nav with section scroll targets
   - Items: **Profile** (scrolls to profiles) | **CV** (scrolls to CV list) | **New** (creates a CV)
   - Added `pb-28` page padding so content is not hidden behind the nav
   - Section IDs: `profiles-section`, `cvs-section`

4. **CV details page** ([`app/cv/[id]/page.tsx`](../app/cv/[id]/page.tsx))
   - Added bottom nav items: **Edit** | **Share** | **Export**
   - **Edit** opens the edit drawer (disabled while editing)
   - **Share** toggles the share panel
   - **Export** triggers `window.print()` for PDF export

5. **Updated related components**
   - [`components/cv/ShareControls.tsx`](../components/cv/ShareControls.tsx) — panel opens on demand via `isOpen` / `onClose`, centered above the bottom nav
   - [`components/editor/FloatingEditControls.tsx`](../components/editor/FloatingEditControls.tsx) — shows Save / Close only while editing (Edit moved to bottom nav)

## How to Test

1. Start the dev server:
   ```bash
   npm run dev
   ```

2. **Guest home** (`http://localhost:3000`)
   - Confirm bottom-centered pill nav with Login and Register
   - Nav bar width wraps its items with no empty space on the right
   - Background is translucent white with blur effect
   - Login → `/login`, Register → `/register`

3. **User dashboard** (sign in, then open `/dashboard`)
   - Bottom nav shows Profile | CV | New
   - Profile scrolls to the profiles section
   - CV scrolls to the CV list section
   - New creates a CV (disabled when at max 3 CVs)

4. **CV details** (open any CV from dashboard)
   - Bottom nav shows Edit | Share | Export
   - Edit opens the edit drawer; Save/Close floats above the nav while editing
   - Share opens the share panel centered above the nav; click backdrop or Close to dismiss
   - Export opens the browser print dialog (save as PDF)

5. **Print / export**
   - Bottom nav is hidden when printing
   - Use Export on a CV page and verify the CV renders without the nav bar in print preview
