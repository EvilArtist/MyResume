# Resume Navigation and Inline Account Panel

## Implementation steps

1. **Resume detail breadcrumb header** (`components/resume/ResumeDetailPageClient.tsx`)
   - Replaced back chevron + title with breadcrumb: `🏠 Home / My Resumes / [Current Resume Name]`
   - Home links to `/`, My Resumes links to `/resumes`, current name is plain truncated text

2. **Resumes list layout** (`components/resume/ResumesPageClient.tsx`)
   - Removed "Back to home" link and signed-in email display
   - Removed white card wrapper; title, resume count, and grid render directly on the gray background
   - Bottom nav updated to `[Home | Resumes | Account]` via shared `getMainNavItems`
   - Account opens inline `HomeAccountPanel` with fly-in/out animation (same pattern as auth form)

3. **Home page navigation** (`components/home/HomePageClient.tsx`)
   - Logged-in bottom nav updated to `[Home | Resumes | Account]`
   - Removed Logout from nav and top-right "Signed in as" badge
   - Account tab opens inline `HomeAccountPanel` instead of navigating to `/account`

4. **Inline Account panel** (`components/auth/HomeAccountPanel.tsx`)
   - Glass card styling reused from `HomeAuthForm` (`glassPanelStyle`, `glassAuthFormClassName`, `glassAuthButtonClassName`)
   - Layout: signed-in email + Logout row, divider, Change Password form (current + new password, Update Password button)
   - Close (X) button and enter/exit animations reuse `home-auth-form--enter/exit` classes

5. **Shared main nav** (`components/navigation/mainNavItems.tsx`)
   - `getMainNavItems(pathname, onAccountClick)` returns Home, Resumes, and Account items with active state

6. **Bottom nav active state** (`components/navigation/BottomNavBar.tsx`)
   - Added `bg-white/40` highlight when `active: true`

7. **Removed `/account` page**
   - Deleted `app/account/page.tsx`
   - Removed `/account` from middleware protected paths and matcher
   - Added redirect: `/account` → `/`

## How to test

1. **Home page (logged in)**
   - Open `/` while signed in
   - Confirm bottom nav shows **Home**, **Resumes**, **Account** (no Logout)
   - **Home** should appear active
   - Click **Account** — bottom nav fades out, account glass card flies up
   - Confirm layout: "Signed in as: [email]" + **Logout**, Change Password fields, **Update Password** button
   - Click **Logout** — returns to `/` as guest
   - Close account panel with X — nav fades back in

2. **Resumes list**
   - Open `/resumes`
   - Confirm no "Back to home" link or email in header area
   - Confirm no white card wrapper — only title, count, and resume grid
   - Confirm bottom nav: **Home | Resumes | Account** with **Resumes** active
   - Click **Account** — inline account panel opens with same styling as sign-in form

3. **Resume detail breadcrumb**
   - Open any resume at `/resumes/[id]`
   - Confirm header shows `🏠 Home / My Resumes / [Resume Name]`
   - Click **Home** → goes to `/`
   - Click **My Resumes** → goes to `/resumes`

4. **Change password**
   - Open Account panel from Home or Resumes
   - Submit valid current + new password — success message appears, fields clear
   - Sign out and sign in with the new password

5. **Removed `/account` route**
   - Visit `/account` — should redirect to `/`
   - Confirm no standalone account page exists

6. **Guest home**
   - While logged out, bottom nav still shows **Login** and **Register** (unchanged)
