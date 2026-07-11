# Generate API Token for AI Agents

## Implementation steps

1. **Agent JWT signing** (`lib/auth/jwt.ts`)
   - Added `AGENT_TOKEN_EXPIRES_SECONDS` (600 seconds / 10 minutes)
   - Added `tokenType: 'agent'` claim to distinguish agent tokens from session JWTs
   - Added `signAgentToken()` to issue short-lived tokens

2. **Bearer auth for CV APIs** (`lib/auth/get-current-user.ts`)
   - Added `getCurrentUserForCvApi()` and `requireCurrentUserForCvApi()`
   - Cookie session auth still works for browser clients
   - Bearer tokens with `tokenType: 'agent'` are accepted only on CV routes
   - Other protected routes (change password, profiles, uploads) remain cookie-only

3. **Generate token endpoint** (`app/api/auth/agent-token/route.ts`)
   - `POST /api/auth/agent-token` — requires signed-in session (cookie)
   - Returns token, expiry, and API usage documentation
   - Rate-limited to 5 requests per minute per IP

4. **CV routes updated**
   - `app/api/cvs/route.ts` — GET list, POST create
   - `app/api/cvs/[id]/route.ts` — GET details, PATCH update, DELETE
   - All use `requireCurrentUserForCvApi()` so agents can authenticate via Bearer token

5. **Account panel UI** (`components/auth/HomeAccountPanel.tsx`)
   - Added "AI Agent Token" section below Change Password
   - "Generate Token" button calls the new endpoint
   - Shows token with expiry time, copy button, and regenerate option
   - Displays `Authorization: Bearer <token>` usage hint

6. **Frontend service** (`services/authService.ts`)
   - Added `generateAgentToken()` and `AgentTokenResponse` type

## API endpoints for agents

All requests require:

```
Authorization: Bearer <token>
```

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/cvs` | List resumes (metadata: id, name, dates) |
| POST | `/api/cvs` | Create a resume |
| GET | `/api/cvs/:id` | Full resume JSON (`cvData`, `themeConfig`, etc.) |
| PATCH | `/api/cvs/:id` | Update resume name, `cvData`, or `themeConfig` |

Token expires **10 minutes** after generation. Generate a new token from the Account panel when needed.

### Example: list resumes

```bash
curl https://your-app.com/api/cvs \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9..."
```

### Example: get resume details

```bash
curl https://your-app.com/api/cvs/{resume-id} \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9..."
```

### Example: update resume

```bash
curl -X PATCH https://your-app.com/api/cvs/{resume-id} \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9..." \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Resume","cvData":{...}}'
```

## How to test

1. **Generate token in Account panel**
   - Sign in and open Account from Home or Resumes bottom nav
   - Scroll to "AI Agent Token" section
   - Click **Generate Token**
   - Confirm a JWT appears with an expiry time ~10 minutes ahead
   - Click **Copy Token** — clipboard should contain the token

2. **List resumes with token**
   - Copy the generated token
   - Run:
     ```bash
     curl http://localhost:3000/api/cvs -H "Authorization: Bearer <token>"
     ```
   - Confirm JSON array of your resumes is returned

3. **Get resume details**
   - Use a resume `id` from the list response:
     ```bash
     curl http://localhost:3000/api/cvs/<id> -H "Authorization: Bearer <token>"
     ```
   - Confirm full resume JSON including `cvData` and `themeConfig`

4. **Update resume**
   - ```bash
     curl -X PATCH http://localhost:3000/api/cvs/<id> \
       -H "Authorization: Bearer <token>" \
       -H "Content-Type: application/json" \
       -d '{"name":"Agent Updated Name"}'
     ```
   - Confirm the name updates in the UI

5. **Token expiry**
   - Wait 10+ minutes (or set `AGENT_TOKEN_EXPIRES_SECONDS` lower for dev testing)
   - Retry the curl request — should return 401 Unauthorized

6. **Security: token scope**
   - Try using the agent token on `PATCH /api/auth/change-password` — should fail (401)
   - Confirm browser session (cookie) still works for all routes including Account panel

7. **Regenerate**
   - Click **Regenerate** in Account panel
   - Old token should stop working; new token should work immediately
