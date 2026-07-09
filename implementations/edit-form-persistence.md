# Edit Form — Keep Changes on Close, Save to Local Storage

## Implementation Steps

1. **Close editor without discarding preview changes**
   - Renamed `cancelEdit` to `closeEdit` in [`src/hooks/useCvEditor.ts`](../frontend/src/hooks/useCvEditor.ts).
   - Closing the drawer (backdrop click or X button) copies the current draft into in-memory `localData` / `localTheme`, then exits edit mode.
   - The CV preview keeps showing the edited values until the page is reloaded.

2. **Save persists to local storage**
   - Updated [`src/services/cvService.ts`](../frontend/src/services/cvService.ts):
     - `getCvData()` / `getThemeConfig()` read from `localStorage` when present, otherwise fall back to bundled defaults.
     - `saveCvData()` / `saveThemeConfig()` write JSON to `localStorage` keys `cv:data` and `cv:theme`.
     - Backend API calls remain TODO for the next phase.

3. **Save flow unchanged in the editor hook**
   - `save()` still calls the service stubs, updates in-memory state, invokes `onSaved`, and closes the editor.
   - [`src/App.tsx`](../frontend/src/App.tsx) syncs saved values into `useCvData` via `onSaved`.

4. **UI wiring**
   - [`FloatingEditControls.tsx`](../frontend/src/components/editor/FloatingEditControls.tsx): close button prop renamed to `onClose`; label updated to "Close editor".
   - Drawer backdrop and close button both call `editor.closeEdit`.

## How to Test

### Run locally

```bash
cd C:\Projects\CV\frontend
npm install
npm run dev
```

### Close keeps session changes (no persistence)

1. Open the CV and click **Edit**.
2. Change a visible field (for example full name).
3. Close the editor via the X button or backdrop — do **not** click Save.
4. Confirm the preview still shows the updated value.
5. Click **Edit** again and confirm the form opens with the same updated value.

### Save persists across reload

1. Edit a field and click **Save**.
2. Reload the page.
3. Confirm the saved value is still shown (loaded from `localStorage`).
4. In DevTools → Application → Local Storage, verify keys `cv:data` and `cv:theme` exist.

### Close without save does not persist across reload

1. Edit a field and close the editor without saving.
2. Reload the page.
3. Confirm the value reverts to the last saved state (or default if never saved).

### Build check

```bash
npm run build
```

Confirm the project compiles without errors.
