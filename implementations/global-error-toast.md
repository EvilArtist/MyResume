# Global Error Toast

## Implementation steps

1. **Toast system** (`components/toast/ToastProvider.tsx`, `components/toast/ToastViewport.tsx`)
   - `ToastProvider` wraps the app in `app/layout.tsx`
   - `useToast()` exposes `showError`, `showSuccess`, and `showToast`
   - Toasts appear above the bottom nav (`bottom-24`), slide in, float out after ~3s

2. **Replaced inline global errors**
   - `ResumeDetailPageClient` — validation and save failures use toast; field-level errors stay inline
   - `ResumesPageClient` — load/delete failures use toast
   - `useCvEditor` / `EditDrawer` — save failures use toast

## How to test

1. Open `/resumes/new`, click **Save** with empty required fields.
2. Confirm a red toast appears above the bottom nav with the validation message.
3. Wait 3 seconds — toast should fade/slide out automatically.
4. Trigger a save API error (e.g. invalid data) and confirm the toast shows the server message.
5. On `/resumes`, trigger a delete failure and confirm toast behavior.
