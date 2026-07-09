# Profiles Page Navigation

## Implementation Steps

1. **Account icon on Home** — added `Settings` icon to the Account item in `HomePageClient` bottom navigation.

2. **Profiles page** — created `app/profiles/page.tsx` with `ProfilesPageClient` that renders a full-page profile list.

3. **Profile navigation** — Home bottom nav **Profile** now uses `href: '/profiles'` instead of opening an overlay panel.

4. **ProfileList component** — extracted reusable list UI into `components/profile/ProfileList.tsx` (replaces overlay `ProfileListPanel`).

5. **Route protection** — `/profiles` added to middleware protected paths.

## How to Test

1. Sign in and open `http://localhost:3000`.
2. Confirm bottom nav shows icons for Profile, CV, Account, and Logout.
3. Confirm Account has a settings icon.
4. Tap **Profile** — should navigate to `/profiles` and show the profile list.
5. Tap **New Profile** or **Edit** — profile card form opens with section swiper.
6. Close the form — returns to the profiles list on `/profiles`.
7. Tap **Back to home** — returns to `/`.
8. Visit `/profiles` while logged out — middleware redirects to `/login`.
