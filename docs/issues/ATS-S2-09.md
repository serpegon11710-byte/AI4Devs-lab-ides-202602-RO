# ATS-S2-09 - Implement candidate creation form UI

## Metadata

- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Story Link**: US-ATS-001
- **Dependencies**: ATS-S2-06, ATS-S2-10, ATS-S2-07

## [original]

### Summary

Implement the recruiter-facing UI form to add a new candidate from the dashboard, including validations, CV upload control, and user feedback states.

### Description

Build an intuitive and responsive candidate intake form with all required fields:

- first name
- last name
- email
- phone
- address
- education
- work experience

The form must support validation feedback before submission, trigger the candidate creation workflow, and show clear success/error messages after submit.

### Acceptance Criteria

1. Form includes first name, last name, email, phone, address, education, and work experience.
2. Required fields and email format are validated before submit.
3. User receives clear success confirmation after candidate is created.
4. User receives clear error message on submission failure.
5. UI is responsive and usable on desktop and mobile layouts.

## [enhanced]

### Product and Functional Scope

Implement the complete recruiter UI flow for candidate intake from dashboard entry point to successful creation confirmation:

1. Recruiter clicks `Add Candidate` from dashboard.
2. Candidate form is displayed with required fields and inline validation.
3. Recruiter uploads optional CV (`PDF`/`DOCX`).
4. Frontend submits candidate payload to backend.
5. UI handles success, validation errors, and server/network failures.

### Field Specification (UI Contract)

- `firstName` (required, text, max 100)
- `lastName` (required, text, max 100)
- `email` (required, valid email, max 254)
- `phone` (required, text, normalized format, max 30)
- `address` (optional, text area, max 500)
- `education` (optional, text area, max 2000)
- `workExperience` (optional, text area, max 4000)
- `cvFile` (optional, file input: `.pdf`, `.docx`)

### API Integration Requirements

- Candidate creation endpoint: `POST /candidates`
- Upload endpoint (if separate): `POST /candidates/{candidateId}/documents`
- The UI must map API validation errors to field-level or global error messages.
- The UI must never expose internal server traces/messages to end users.

### Error and Feedback Behavior

- **Success**: show confirmation banner/toast and clear next action (`View Candidate` or `Add Another`).
- **Validation error (4xx)**: show field-level hints and keep user input.
- **Network/server error (5xx/timeouts)**: show global retryable error message.
- **Upload error**: show specific file type/size error and preserve other form data.

### Accessibility and Compatibility Requirements

- All controls must have associated labels.
- Keyboard navigation must cover all actionable elements.
- Error messages must be programmatically associated to fields.
- Minimum compatibility: latest Chrome, Edge, Firefox; responsive at mobile/tablet/desktop breakpoints.

### Implementation Notes (Expected Files)

Frontend file names can vary, but implementation should include:

- recruiter dashboard page/component (add entry point button/link)
- candidate form component/module
- candidate API client/service
- validation schema module (recommended: Zod)
- test files for component and interaction behavior

### Definition of Complete (Ticket Level)

- UI form is reachable from dashboard in one interaction.
- All specified fields and validations are implemented.
- Integration with backend endpoints is working in happy path and error paths.
- Accessibility checks and responsive behavior are validated.
- Automated tests pass in CI.

### Acceptance Criteria

1. Dashboard includes a clearly visible `Add Candidate` action.
2. Form renders all specified fields and file input for CV.
3. Client-side validation enforces required fields and valid email before submit.
4. UI sends payload using expected API contract and handles API response states.
5. Success message is shown after candidate is created.
6. User-friendly error message is shown for network/server failures.
7. Form is keyboard-accessible and responsive across supported breakpoints.

### Test Plan

- **Unit/Component tests**
  - render fields and labels
  - validate required fields and email format
  - validate upload control behavior
- **Interaction tests**
  - successful submit flow with confirmation
  - API validation error mapping to UI
  - API/network failure global error behavior
- **Accessibility checks**
  - label-input associations
  - tab order and focus visibility
  - accessible error messaging

### Non-Functional Requirements

- Fast feedback: client-side validation should run without noticeable delay.
- Privacy: do not log candidate PII in browser console.
- Maintainability: separate view, validation, and API interaction concerns.

