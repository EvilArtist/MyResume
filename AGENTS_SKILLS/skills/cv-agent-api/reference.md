# CV Agent API Reference

## Authentication

```
Authorization: Bearer <agent-token>
```

Token lifetime: 10 minutes. Generated in the app Account panel.

## Endpoints

| Method | Path | Body | Response |
|--------|------|------|----------|
| GET | `/api/cvs` | — | Array of resume metadata |
| POST | `/api/cvs` | `createCv` | Full resume record |
| GET | `/api/cvs/:id` | — | Full resume record |
| PATCH | `/api/cvs/:id` | `updateCv` | Full resume record |

### List item shape

```json
{
  "id": "clxxx",
  "name": "CV 1",
  "profileId": null,
  "shareToken": null,
  "sharedAt": null,
  "createdAt": "2026-07-11T...",
  "updatedAt": "2026-07-11T..."
}
```

### Full resume shape

```json
{
  "id": "clxxx",
  "userId": "clxxx",
  "profileId": null,
  "name": "CV 1",
  "cvData": { },
  "themeConfig": { },
  "shareToken": null,
  "sharedAt": null,
  "createdAt": "2026-07-11T...",
  "updatedAt": "2026-07-11T..."
}
```

## createCv body

```json
{
  "name": "string",
  "cvData": { },
  "themeConfig": { },
  "profileId": "optional profile id"
}
```

Max 3 resumes per user.

## updateCv body

All fields optional; include only what changes:

```json
{
  "name": "string",
  "cvData": { },
  "themeConfig": { }
}
```

## cvData schema

```json
{
  "fullName": "string (required)",
  "jobTitle": "string",
  "profileImage": "string | null",
  "profile": "string (summary/bio)",
  "contact": {
    "phone": "string (required, valid phone)",
    "email": "string (required, valid email)",
    "address": "string",
    "links": [
      {
        "id": "unique-string",
        "type": "facebook | linkedin | github | zalo | website",
        "value": "string"
      }
    ]
  },
  "education": [
    {
      "startYear": 2018,
      "endYear": 2022,
      "degree": "string",
      "institution": "string"
    }
  ],
  "skills": [
    { "name": "string", "level": 1 }
  ],
  "certifications": [
    { "name": "string", "organization": "string" }
  ],
  "experience": [
    {
      "startYear": 2020,
      "endYear": 2024,
      "title": "string",
      "company": "string",
      "location": "string",
      "summary": "string",
      "highlights": ["string"]
    }
  ]
}
```

`experience[].endYear` may be `null` for current employment.

## themeConfig schema

```json
{
  "pageBackground": {
    "type": "solid",
    "color": "#ffffff"
  }
}
```

Or:

```json
{ "type": "image", "imageSrc": "/path/to/image.png" }
```

Or:

```json
{ "type": "pattern", "pattern": "light-gray-diagonal" }
```

Full themeConfig:

```json
{
  "pageBackground": { "type": "pattern", "pattern": "light-gray-diagonal" },
  "sidebarBackground": "#e5e5e5",
  "accentColor": "#2b2b2b",
  "headerBackground": "#f5b792",
  "templateId": "modern-two-column",
  "customTemplateUrl": "optional URL for custom template bundle"
}
```

### Built-in templateId values

- `modern-two-column`
- `peach-sidebar`
- `yellow-sidebar`
- `green-sidebar`
- `golden-charcoal`
- `slate-gold`
- `classic-single-column`
- `decker`

### Pattern names (pageBackground.pattern)

- `light-gray-diagonal`
- `brown-eggs`
- `deep-ocean-glow`
- `wood-001` through `wood-006`

## Environment variables

| Variable | Default | Purpose |
|----------|---------|---------|
| `CV_AGENT_TOKEN` | — | Bearer token from Account panel |
| `CV_API_BASE_URL` | `http://localhost:3000` | API host |
| `CV_AGENT_TOKEN_FILE` | — | Path to file containing token |

## Common errors

| HTTP | Meaning |
|------|---------|
| 401 | Missing, expired, or invalid token |
| 403 | CV limit reached (3 max) |
| 404 | Resume or profile not found |
| 400 | Invalid JSON body / validation error |
