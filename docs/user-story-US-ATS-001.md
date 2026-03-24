# User Story US-ATS-001 - Add Candidate to ATS

## Story

**As a** recruiter,  
**I want** to add candidates to the ATS,  
**So that** I can manage their profile data and selection process efficiently.

## Business Value

- Reduces candidate intake friction for recruiters.
- Creates a consistent candidate profile baseline for downstream processes.
- Improves traceability from candidate creation to hiring decision.

## Acceptance Criteria

1. A clearly visible button/link exists on the recruiter dashboard to add a new candidate.
2. Selecting that action opens a form including:
   - first name
   - last name
   - email
   - phone
   - address
   - education
   - work experience
3. Form data validation enforces completeness and correctness:
   - required fields cannot be empty
   - email format must be valid
4. Recruiter can upload CV in `PDF` or `DOCX`.
5. On successful submission, user sees a confirmation message.
6. On failure (for example server connectivity issues), user sees a clear error message.
7. Feature is accessible and compatible across common devices and browsers.

## Notes

- UI must be intuitive to reduce onboarding/training time.
- Consider autocomplete for education and work experience based on existing system data.

## Technical Tasks

- Implement frontend UI for adding candidate.
- Implement backend endpoint and use case for candidate intake.
- Ensure candidate data security and privacy.

## Domain and Technical Scope

### Domain Objects (initial)

- `Candidate`
- `CandidateDocument` (CV metadata and storage reference)

### API Scope (initial)

- `POST /candidates` for candidate creation
- `POST /candidates/{candidateId}/documents` for CV upload (or multipart extension on creation endpoint)

### Validation Scope

- Domain validation for required fields and email format.
- Request payload validation at API boundary.
- File validation:
  - allowed MIME/types: PDF, DOCX
  - max file size (to be defined)

### Security and Privacy

- Validate and sanitize input payloads.
- Restrict file types and scan upload metadata.
- Avoid exposing sensitive candidate data in logs.
- Apply least-privilege access for recruiter actions.

## TDD Plan

1. Failing unit tests for candidate creation rules.
2. Failing integration tests for `POST /candidates`.
3. Failing tests for upload validation and error handling.
4. Implement minimum code to pass tests.
5. Refactor while preserving green tests.

## Ticket Traceability

- **Directly affected existing tickets**:
  - `ATS-S2-01` (candidate create/update backend use cases)
  - `ATS-S2-04` (frontend form workflow)
  - `ATS-S5-02` (error handling consistency)
  - `ATS-S5-05` (frontend resilience and fallback UX)
- **New tickets required to fully cover this story**:
  - `ATS-S2-06` Recruiter dashboard entry point for candidate creation
  - `ATS-S2-07` CV upload support (`PDF`/`DOCX`) with backend validation
  - `ATS-S2-08` Accessibility and cross-browser verification for candidate intake flow

## Definition of Done (Story Level)

- All acceptance criteria are implemented and tested.
- Unit and integration tests pass in CI.
- API contract and UI behavior are documented.
- Recruiter can complete candidate intake end-to-end without manual workaround.

