# Remove Dashboard and Profile Flow on Home

## Implementation Steps

1. **Removed Dashboard page** — deleted `app/dashboard/page.tsx`. Middleware redirects `/dashboard` to `/`.

2. **Post-login navigation** — login and register now redirect to `/` (Home) instead of `/dashboard`.

3. **Home page client** — `components/home/HomePageClient.tsx` renders the default CV preview and auth-aware bottom navigation:
   - **Guest**: Login | Register
   - **Signed in**: Profile | CV | Account | Logout

4. **Profile list** — tapping **Profile** navigates to `/profiles`. The profiles page shows the list with **New Profile**, **Edit**, and **Delete** (`components/profile/ProfileList.tsx`, `app/profiles/page.tsx`).

5. **Profile card form** — `components/profile/ProfileCardForm.tsx` opens for new or edit profile:
   - Close button and Save in the top bar
   - Horizontal swiper for all profile sections (reuses existing form sections)
   - Bottom navigation: **General | Contact | Education | Skill | Certifications | Experience**
   - Tapping a bottom nav item swipes to that section; swiping updates the active nav item

6. **CV list** — `components/profile/CvListPanel.tsx` preserves CV management from the old dashboard (list, create, delete, open, create from profile).

7. **SectionSwiper** — supports controlled `activeIndex`, `onActiveIndexChange`, and `hideHeader` for bottom-nav-driven navigation.

8. **BottomNavBar** — added `compact` mode and horizontal scroll for six section tabs.

9. **Account page** — “Back to home” link replaces “Back to dashboard”.

## How to Test

1. Start the dev server:
   ```bash
   npm run dev
   ```

2. Open `http://localhost:3000` — confirm the home CV preview and **Login | Register** bottom nav.

3. Sign in — confirm redirect to `/` (not `/dashboard`).

4. Bottom nav shows **Profile | CV | Account | Logout**.

5. Tap **Profile** — navigates to `/profiles` and shows the profile list with **New Profile** and existing profiles.

6. Tap **New Profile** or **Edit** on a profile:
   - Profile card form appears with Close (X) and Save at the top
   - Bottom nav shows: General | Contact | Education | Skill | Certifications | Experience
   - Tap each tab — form swipes to the matching section
   - Swipe horizontally — active bottom tab updates
   - Fill fields, tap **Save** — profile is created/updated and form closes back to the list

7. Tap **CV** — CV list opens; create, open, or delete CVs as before.

8. Visit `/dashboard` — should redirect to `/`.

9. Open `/account` — **Back to home** returns to `/`.
