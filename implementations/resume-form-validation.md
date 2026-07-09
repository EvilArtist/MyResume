# Resume Form Field Validation

## Required fields

| Section | Fields |
|---------|--------|
| **General** | Full name |
| **Contact** | Phone, Email, Link value (per added link) |
| **Education** | Degree, Institution (per entry) |
| **Skill** | Name (per entry) |
| **Certifications** | Name, Organization (per entry) |
| **Experience** | Title, Company, Summary (per entry) |

Empty sections (no entries added) are allowed. Validation applies to each row the user adds.

## Implementation

- `lib/validation/cvFormValidation.ts` — client-side validation with indexed field errors
- `lib/validation/schemas.ts` — matching server-side Zod rules
- Form sections show inline errors; save failures show a concise toast naming affected sections
- On save failure, form jumps to the first section with errors

### Toast message examples

- One section: `Please fill in valid values in the Contact section of the profile form.`
- Multiple sections: `Please fill in valid values in the profile form: General, Contact, and Experience.`

## How to test

1. Add a skill with an empty name — **Save** should fail with "Name is required".
2. Add education without degree/institution — both fields show errors.
3. Add a contact link with empty value — "Value is required".
4. Add certification/experience entries missing required fields — inline errors appear.
5. Fill all required fields — **Save** succeeds.
6. Confirm toast shows a concise section summary (not every field error) and auto-dismisses after 3 seconds.
