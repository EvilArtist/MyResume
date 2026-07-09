# Resumes Page

Replace the profiles flow with a unified Resumes experience backed by the CV API.

## Implementation steps

1. **Removed profiles pages** — deleted `app/profiles/page.tsx`, `app/profiles/new/page.tsx`, and `app/profiles/[id]/page.tsx`. Middleware redirects `/profiles/*` to `/resumes/*`.

2. **Created resumes list page** — `app/resumes/page.tsx` with `ResumesPageClient` showing a card grid of resume previews (`ScaledCvPreview`) plus an **Add Resume** card as the last item. Selecting a card navigates to `/resumes/{id}`. Add creates a new CV via API with empty `emptyCvData` and navigates to the new resume.

3. **Created resume detail page** — `app/resumes/[id]/page.tsx` with `ResumeDetailPageClient`:
   - **Desktop edit mode**: split view — left preview (scaled), right profile form with tab list at top.
   - **Desktop preview mode**: full-width CV preview, form hidden.
   - **Mobile edit mode**: profile form only, preview hidden.
   - **Mobile preview mode**: full preview only, form hidden.

4. **Form section tabs** — moved General | Contact | Education | Skill | Certifications | Experience | Template Config from bottom nav to `FormSectionTabs` at the head of the profile form (`components/resume/FormSectionTabs.tsx`, `components/resume/resumeSections.ts`).

5. **Bottom nav on detail page** — Edit mode: Preview | Export | Share | Save. Preview mode: Edit | Export | Share | Save.

6. **Updated navigation** — Home bottom nav **Resumes** links to `/resumes`. Removed CV list overlay from home. Middleware protects `/resumes/*` and redirects `/cv/{id}` to `/resumes/{id}`.

## How to test

1. Sign in and open `/resumes`.
2. Confirm the page shows resume preview cards and an **Add Resume** card at the end.
3. Tap **Add Resume** — a new resume is created with empty fields and you land on `/resumes/{id}` in edit mode.
4. On desktop, confirm split view: scaled preview on the left, form with section tabs on the right.
5. Switch sections via the tab list (General, Contact, Education, Skill, Certifications, Experience, Template Config).
6. Tap **Preview** in the bottom nav — on desktop, form hides and preview goes full width; on mobile, only preview is shown.
7. Tap **Edit** — on desktop, split view returns; on mobile, only the form is shown.
8. Edit fields and tap **Save** — changes persist after reload.
9. Tap **Share** — share panel opens; enable/copy share link.
10. Tap **Export** — browser print dialog opens with the full CV layout.
11. Go back to `/resumes`, tap an existing card — opens that resume.
12. Hover a card and delete — resume is removed from the list.
13. Visit `/profiles` while logged in — redirects to `/resumes`.
14. Visit `/cv/{id}` — redirects to `/resumes/{id}`.
15. From home, tap **Resumes** in the bottom nav — navigates to `/resumes`.
