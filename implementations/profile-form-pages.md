# Profile Form Pages

## Implementation Steps

1. **New routes**
   - `/profiles/new` — create a new profile
   - `/profiles/[id]` — edit an existing profile

2. **Page layout** — `ProfileFormPageClient` renders the form as an in-page card (not a modal):
   - Header: back chevron → `/profiles`, title, **Preview** and **Save** on the right
   - Card: profile form swiper (edit mode) or template preview (preview mode)
   - Bottom nav: General | Contact | Education | Skill | Certifications | Experience (edit mode only)

3. **Removed modal form** — deleted `ProfileCardForm.tsx`. Profiles list navigates to `/profiles/new` or `/profiles/[id]`.

4. **Preview** — `ProfilePreviewPanel` lets users pick a template (via `ThemeFormSection`) and see a scaled live CV preview. **Preview** / **Edit** toggles between form and preview.

5. **Profile name** — editable in the General section.

## How to Test

1. Sign in and open `/profiles`.
2. Tap **New Profile** — should navigate to `/profiles/new`.
3. Confirm layout:
   - Left chevron back to profiles (no X button)
   - Title "New Profile"
   - **Preview** and **Save** on the right
   - White card with the profile form inside
4. Use bottom section tabs to swipe between form sections.
5. Tap **Preview** — card shows template selector and scaled CV preview.
6. Change template — preview updates.
7. Tap **Edit** — returns to the form.
8. Tap **Save** — profile is created and you return to `/profiles`.
9. Tap **Edit** on a profile — navigates to `/profiles/[id]` with saved data loaded.
10. Tap chevron back — returns to `/profiles` without saving.
