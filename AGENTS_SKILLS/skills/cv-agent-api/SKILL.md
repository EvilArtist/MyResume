---
name: cv-agent-api
description: >-
  Access, create, and update CV resumes via the CV Builder agent API using
  Python scripts. Use when the user asks Claude or an AI agent to read, list,
  create, or edit resumes/CVs, work with cvData JSON, or use a CV agent token.
---

# CV Agent API

Use the Python scripts in `scripts/` to interact with the CV Builder API. Do not hand-roll HTTP calls unless a script is missing.

## Prerequisites

1. User signs in to the CV app and opens **Account → Generate Token**.
2. Token expires in **10 minutes**. Regenerate if API calls return 401.
3. Provide the token via one of:
   - `CV_AGENT_TOKEN` environment variable
   - `--token` flag on each script
   - `.cv-agent-token` file in the project root (gitignored)

Optional: set `CV_API_BASE_URL` (default `http://localhost:3000`).

## Scripts

Run from the skill directory:

```bash
python scripts/list_cvs.py
python scripts/get_cv.py <resume-id>
python scripts/create_cv.py --name "My CV"
python scripts/update_cv.py <resume-id> --payload update.json
```

| Script | Purpose |
|--------|---------|
| `list_cvs.py` | List resume metadata (id, name, dates) |
| `get_cv.py` | Fetch full resume JSON (`cvData`, `themeConfig`) |
| `create_cv.py` | Create a resume |
| `update_cv.py` | Patch name, `cvData`, and/or `themeConfig` |

All scripts print JSON to stdout. Errors exit non-zero with a readable message.

## Standard workflows

### List and inspect

```bash
python scripts/list_cvs.py
python scripts/get_cv.py clxxxxxxxx > resume.json
```

### Create from template

```bash
python scripts/create_cv.py --name "Jane Doe CV" \
  --cv-data scripts/templates/example_create_payload.json
```

Or pass a full payload:

```bash
python scripts/create_cv.py --name "ignored" \
  --payload scripts/templates/example_create_payload.json
```

### Update existing resume

Always fetch first, edit locally, then patch:

```bash
python scripts/get_cv.py <resume-id> > resume.json
# edit resume.json — keep cvData schema valid
python scripts/update_cv.py <resume-id> --payload update.json
```

`update.json` may include any subset of:

```json
{
  "name": "Updated title",
  "cvData": { "...": "full cvData object" },
  "themeConfig": { "...": "full themeConfig object" }
}
```

When updating `cvData`, send the **complete** object (merge edits into the fetched resume). Partial `cvData` fields are not merged server-side.

## cvData rules

Required top-level fields: `fullName`, `jobTitle`, `profile`, `contact`, `education`, `skills`, `certifications`, `experience`.

- `contact.phone` and `contact.email` must be non-empty valid values when saving
- `skills[].level` is integer 1–5
- `contact.links[].type`: `facebook`, `linkedin`, `github`, `zalo`, `website`
- `experience[].endYear` may be `null` for current roles

See [reference.md](reference.md) for full schema and template IDs.

## Agent checklist

```
Task progress:
- [ ] Confirm token is available (ask user to generate if missing/expired)
- [ ] list_cvs.py to find target resume ID
- [ ] get_cv.py before any edit
- [ ] Build valid cvData JSON
- [ ] update_cv.py or create_cv.py
- [ ] get_cv.py again to verify changes
```

## Additional resources

- API token feature: `implementations/generate-api-token.md`
- Full schema and template list: [reference.md](reference.md)
- Example payloads: `scripts/templates/`
