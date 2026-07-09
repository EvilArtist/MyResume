# Homepage Inline Auth Form

## Implementation steps

1. Created shared glass panel styles in `components/navigation/glassPanelStyles.ts` and reused them in `BottomNavBar` and the new auth form.
2. Added `HomeAuthForm` in `components/auth/HomeAuthForm.tsx`:
   - Fixed at bottom center (`width: 450px`, `max-width: 90%`)
   - Same `rounded-full` border, frosted background, and backdrop filter as `BottomNavBar`
   - Close icon button in the top-right corner
   - Login and register modes with switch links
   - **Sign in** / **Create account** submit buttons use the same glass styling with `box-shadow`
3. Auth form and bottom nav animations:
   - Login/register form flies up on open (`home-auth-form--enter`)
   - Form flies down on close (`home-auth-form--exit`)
   - Bottom nav fades out when form opens, fades in when form closes
3. Updated `HomePageClient`:
   - Login / Register open the inline form and hide `BottomNavBar`
   - Supports `/?auth=login` and `/?auth=register` query params
   - Closes the form on success or close
4. Removed standalone pages `app/login/page.tsx` and `app/register/page.tsx`.
5. Updated `middleware.ts`:
   - `/login` → `/?auth=login`
   - `/register` → `/?auth=register`
   - Protected-route redirects go to `/?auth=login`
6. Updated logout redirects in resume/profile pages to return to `/`.
7. Wrapped `HomePageClient` in `Suspense` on `app/page.tsx` for `useSearchParams`.

## How to test

1. Open `/` while logged out.
2. Confirm bottom nav shows **Login** and **Register**.
3. Click **Login** — bottom nav fades out and the form flies up from the bottom.
4. Click the close icon — form flies down, bottom nav fades back in.
5. Click **Register** — register form appears with the same styling.
6. Switch between Login and Register using the inline links.
7. Submit valid credentials — form closes and signed-in nav appears.
8. Visit `/login` or `/register` — should redirect to `/?auth=login` or `/?auth=register`.
9. Visit `/resumes` while logged out — should redirect to `/?auth=login` with the form open.
10. Logout from any page — should return to `/`.
