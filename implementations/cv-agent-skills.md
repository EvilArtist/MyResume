# CV Agent API Skills

## Implementation steps

1. **Project skill** (`.cursor/skills/cv-agent-api/SKILL.md`)
   - Documents when and how AI agents (Claude) should use the CV API
   - Standard workflows: list → get → edit → update
   - Token setup via `CV_AGENT_TOKEN` or `.cv-agent-token`

2. **Python client** (`scripts/cv_client.py`)
   - Stdlib-only HTTP client (`urllib`)
   - Resolves token from env, flag, or token file
   - Resolves base URL from `CV_API_BASE_URL`

3. **CLI scripts**
   - `list_cvs.py` — GET `/api/cvs`
   - `get_cv.py` — GET `/api/cvs/:id`
   - `create_cv.py` — POST `/api/cvs`
   - `update_cv.py` — PATCH `/api/cvs/:id`

4. **JSON templates** (`scripts/templates/`)
   - `empty_cv_data.json` — minimal valid cvData
   - `default_theme.json` — modern-two-column theme
   - `example_create_payload.json` — full create example

5. **Reference** (`reference.md`)
   - Full cvData / themeConfig schema
   - Template IDs, pattern names, error codes

6. **Gitignore**
   - `.cv-agent-token` added so local tokens are not committed

## How to test

1. **Generate token**
   - Sign in, open Account panel, click **Generate Token**
   - Copy token and set:
     ```powershell
     $env:CV_AGENT_TOKEN = "<token>"
     $env:CV_API_BASE_URL = "http://localhost:3000"
     ```

2. **List resumes**
   ```powershell
   python .cursor/skills/cv-agent-api/scripts/list_cvs.py
   ```
   Expect JSON array of resume metadata.

3. **Get resume details**
   ```powershell
   python .cursor/skills/cv-agent-api/scripts/get_cv.py <resume-id>
   ```
   Expect full JSON with `cvData` and `themeConfig`.

4. **Create resume**
   ```powershell
   python .cursor/skills/cv-agent-api/scripts/create_cv.py `
     --payload .cursor/skills/cv-agent-api/scripts/templates/example_create_payload.json
   ```
   Expect 201 response JSON with new resume `id`.

5. **Update resume**
   - Save a patch file `update.json`:
     ```json
     { "name": "Agent Updated CV" }
     ```
   ```powershell
   python .cursor/skills/cv-agent-api/scripts/update_cv.py <resume-id> --payload update.json
   ```

6. **Token file fallback**
   - Save token to `.cv-agent-token` in project root
   - Unset `CV_AGENT_TOKEN` and rerun `list_cvs.py` — should still work

7. **Expired token**
   - Wait 10+ minutes or use an old token
   - Script should exit with `HTTP 401: Unauthorized`

8. **Skill discovery**
   - In Cursor, invoke skill `cv-agent-api` or ask agent to "list my CVs using the agent API"
   - Agent should run the Python scripts instead of writing ad-hoc HTTP code
