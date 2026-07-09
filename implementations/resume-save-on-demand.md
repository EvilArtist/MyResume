# Resume Save on Demand & Share Gating

## Implementation steps

1. **Deferred persistence** (`components/resume/ResumesPageClient.tsx`)
   - **Add Resume** navigates to `/resumes/new` without calling the API.
   - No resume record is created until the user clicks **Save**.

2. **New resume route** (`/resumes/new`)
   - Handled by `app/resumes/[id]/page.tsx` with `resumeId === 'new'`.
   - `ResumeDetailPageClient` seeds local draft state from `emptyCvData` and `defaultTheme`.

3. **Save behavior** (`components/resume/ResumeDetailPageClient.tsx`)
   - **New resume**: `createCv` on **Save**, then `router.replace` to `/resumes/{id}`.
   - **Existing resume**: `updateCv` on **Save** only.
   - Form edits update local draft state only; nothing is persisted automatically.

4. **Share button gating**
   - Share is hidden on `/resumes/new` (no persisted id).
   - Share appears after first save (URL has a real id) and for existing resumes.
   - `ShareControls` renders only when `canShare` is true.

## How to test

1. Open `/resumes` and tap **Add Resume**.
2. Confirm URL is `/resumes/new` and bottom nav shows Preview | Export | Save (no Share).
3. Edit fields, go back to `/resumes` — no new card should appear.
4. Return to `/resumes/new`, click **Save** — resume is created and URL becomes `/resumes/{id}`.
5. Confirm **Share** appears in the bottom nav after save.
6. Open an existing resume — **Share** is visible immediately.
7. Edit and switch tabs/preview — changes are not persisted until **Save** is clicked again.
