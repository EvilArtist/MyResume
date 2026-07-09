# Login 400 Bad Request Fix

## Root Cause

`POST /api/auth/login` returns **400** from two server-side checks:

| Source | Response message | When |
|--------|------------------|------|
| Zod validation (`loginSchema`) | `Invalid email` or password length error | Malformed email or empty password |
| Honeypot (`assertHoneypotEmpty`) | `Invalid request` | Hidden `website` field has any value |

The most likely cause for real users was **browser/password-manager autofill** on the honeypot field. The hidden input used:

- `id="website"`
- `name="website"`
- Label text: **Website**

Browsers treat that as a normal website field and autofill it, which triggers the honeypot and returns **400 Invalid request**.

Wrong credentials return **401**, not 400. Database/JWT failures return **500**.

## Implementation Steps

1. **Hardened honeypot field** in [`components/auth/HoneypotField.tsx`](../components/auth/HoneypotField.tsx)
   - Renamed input to `hp_field_confirm` (no longer `website`)
   - Added `readOnly` + remove on focus to block autofill
   - Added `useHoneypotField()` hook that clears the field on mount (catches late autofill)

2. **Login / register / account pages**
   - Use `useHoneypotField()` instead of plain `useState('')`
   - Trim email before submit
   - Omit empty `website` from API payload

3. **Validation** in [`lib/validation/schemas.ts`](../lib/validation/schemas.ts)
   - `.trim()` on email for login and register schemas

## How to Test

1. Start the app and open `/login`
2. Sign in with valid credentials — expect **200** and redirect to `/dashboard`
3. Sign in with wrong password — expect **401** `Invalid email or password` (not 400)
4. Sign in with invalid email format — expect **400** with `Invalid email` shown on the form
5. In DevTools, fill the honeypot field manually before submit — expect **400** `Invalid request`
6. Reload `/login` with a password manager enabled — honeypot should stay empty and login should succeed

### API smoke test

```bash
# Validation error (400)
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"not-an-email\",\"password\":\"x\"}"

# Honeypot triggered (400)
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"user@example.com\",\"password\":\"password123\",\"website\":\"http://spam.com\"}"

# Wrong credentials (401)
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"user@example.com\",\"password\":\"wrong\"}"
```
