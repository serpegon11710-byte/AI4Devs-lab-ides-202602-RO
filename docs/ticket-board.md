# LTI ATS Ticket Board

## Purpose

This board provides a sprint-ready backlog with ticket IDs, priorities, estimates, dependencies, and acceptance criteria.

## Field Definitions

- **ID**: unique ticket identifier
- **Type**: `Feature`, `Tech`, `Test`, `Docs`, `Ops`
- **Priority**: MoSCoW (`Must`, `Should`, `Could`, `Won't now`)
- **Estimate**: story points
- **Dependencies**: ticket IDs that should be completed first

## User Story Traceability

### US-ATS-001 - Add Candidate to ATS

- **Story file**: `docs/user-story-US-ATS-001.md`
- **Affected existing tickets**:
  - `ATS-S2-01` candidate creation/update backend logic
  - `ATS-S2-04` frontend form workflow (extended to candidate intake UX states)
  - `ATS-S5-02` standardized backend error handling
  - `ATS-S5-05` frontend fallback and runtime error resilience
- **New tickets added for full acceptance coverage**:
  - `ATS-S2-06` recruiter dashboard entry point for candidate creation
  - `ATS-S2-07` CV upload support (`PDF`, `DOCX`) and validation
  - `ATS-S2-08` accessibility and cross-browser/device verification
  - `ATS-S2-09` candidate creation form UI implementation
  - `ATS-S2-10` candidate intake backend + database modeling
  - `ATS-S2-11` candidate data security and privacy controls

---

## Sprint 1 - Foundation and First Vertical Slice

### ATS-S1-01

- **Title**: Create backend DDD module skeleton
- **Type**: Tech
- **Priority**: Must
- **Estimate**: 3
- **Dependencies**: None
- **Description**: Create bounded context folders (`jobs`, `candidates`, `applications`) with `domain`, `application`, and `infrastructure` layers.
- **Acceptance Criteria**:
  - Folder structure exists and is documented.
  - No domain code depends on Express or Prisma.

### ATS-S1-02

- **Title**: Add use-case and test templates
- **Type**: Tech
- **Priority**: Must
- **Estimate**: 3
- **Dependencies**: ATS-S1-01
- **Description**: Add reusable templates for use cases and Red-Green-Refactor tests.
- **Acceptance Criteria**:
  - At least one template for use case and one for test is available.
  - Team can generate a new use case from template.

### ATS-S1-03

- **Title**: Configure CI quality gates
- **Type**: Ops
- **Priority**: Must
- **Estimate**: 3
- **Dependencies**: None
- **Description**: Configure pipeline to run `lint`, `test`, and `build` for frontend and backend.
- **Acceptance Criteria**:
  - CI runs on pull requests.
  - Pipeline fails on lint/test/build errors.

### ATS-S1-04

- **Title**: Implement create job use case and endpoint
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S1-01, ATS-S1-02
- **Description**: Build domain logic and API endpoint to create jobs.
- **Acceptance Criteria**:
  - Endpoint creates valid job records.
  - Domain validation rules are enforced.
  - Unit and integration tests pass.

### ATS-S1-05

- **Title**: Implement list jobs endpoint
- **Type**: Feature
- **Priority**: Should
- **Estimate**: 3
- **Dependencies**: ATS-S1-04
- **Description**: Expose job listing endpoint with basic pagination.
- **Acceptance Criteria**:
  - Endpoint returns paginated jobs.
  - Response contract is documented.

### ATS-S1-06

- **Title**: Build frontend jobs list page
- **Type**: Feature
- **Priority**: Should
- **Estimate**: 3
- **Dependencies**: ATS-S1-05
- **Description**: Create UI page to display jobs list from backend.
- **Acceptance Criteria**:
  - Jobs are fetched and rendered.
  - Loading and empty states are handled.

---

## Sprint 2 - Applications MVP

### ATS-S2-01

- **Title**: Implement candidate create/update use cases
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S1-01
- **Description**: Add candidate lifecycle foundation and persistence.
- **Story Link**: US-ATS-001
- **Acceptance Criteria**:
  - Candidate can be created and updated.
  - Validation rules and tests are present.
  - Candidate required fields and valid email constraints are enforced.

### ATS-S2-02

- **Title**: Implement application submission use case
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S2-01, ATS-S1-04
- **Description**: Allow candidates to apply to open jobs.
- **Acceptance Criteria**:
  - Application is created only for open jobs.
  - Invalid submissions are rejected with clear errors.

### ATS-S2-03

- **Title**: Implement application status transitions
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S2-02
- **Description**: Enforce valid transitions (`received`, `in_review`, `rejected`, `hired`).
- **Acceptance Criteria**:
  - Valid transitions succeed, invalid transitions fail.
  - Transition rules covered by unit tests.

### ATS-S2-04

- **Title**: Build application form and status UI
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S2-02, ATS-S2-03
- **Description**: Build frontend workflow for apply + status visualization.
- **Story Link**: US-ATS-001 (partial UI behavior alignment)
- **Acceptance Criteria**:
  - User can submit application from UI.
  - Status updates are reflected in UI.
  - Success and error states follow shared UX notification patterns.

### ATS-S2-06

- **Title**: Add dashboard entry point for candidate creation
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 3
- **Dependencies**: ATS-S2-01
- **Description**: Add a clearly visible button/link on recruiter dashboard to start candidate creation flow.
- **Story Link**: US-ATS-001
- **Acceptance Criteria**:
  - Recruiter dashboard includes a visible "Add Candidate" action.
  - Action opens candidate creation form in one interaction.
  - Works on desktop and mobile layouts.

### ATS-S2-07

- **Title**: Implement CV upload support for candidate intake
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S2-01
- **Description**: Allow recruiters to upload candidate CV files in PDF/DOCX and validate type/size at API boundary.
- **Story Link**: US-ATS-001
- **Acceptance Criteria**:
  - Candidate form accepts CV upload (`PDF`, `DOCX`).
  - Backend rejects invalid file type with clear error message.
  - Successful upload returns confirmation and associates document with candidate.

### ATS-S2-08

- **Title**: Validate accessibility and browser compatibility for candidate intake
- **Type**: Test
- **Priority**: Must
- **Estimate**: 3
- **Dependencies**: ATS-S2-06, ATS-S2-07
- **Description**: Verify accessibility and cross-browser/device compatibility for the full "add candidate" flow.
- **Story Link**: US-ATS-001
- **Acceptance Criteria**:
  - Keyboard navigation works across the flow.
  - Form labels, focus states, and validation messages are accessible.
  - Candidate intake flow works in supported browsers and responsive breakpoints.

### ATS-S2-09

- **Title**: Implement candidate creation form UI
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S2-06
- **Description**: Build the recruiter-facing form UI for adding candidates, including required fields, validation feedback, upload control, and submission UX.
- **Story Link**: US-ATS-001
- **Acceptance Criteria**:
  - Form includes first name, last name, email, phone, address, education, and work experience.
  - Required field validation and email format validation run before submit.
  - Success confirmation and error feedback are clearly displayed.
  - UX is responsive and intuitive for recruiter dashboard users.

### ATS-S2-10

- **Title**: Implement candidate intake backend and database model
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 8
- **Dependencies**: ATS-S2-01
- **Description**: Develop backend use cases, API endpoints, and Prisma/PostgreSQL modeling required to process candidate form submissions and persist candidate data.
- **Story Link**: US-ATS-001
- **Acceptance Criteria**:
  - Database model supports candidate profile fields from the form.
  - `POST /candidates` validates payload and persists candidate data.
  - Upload metadata is associated to the candidate record.
  - Unit and integration tests cover happy path and validation failures.

### ATS-S2-11

- **Title**: Enforce candidate data security and privacy controls
- **Type**: Tech
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S2-10
- **Description**: Apply security and privacy controls for candidate intake, including input sanitization, safe file validation, secure error handling, and sensitive data protection.
- **Story Link**: US-ATS-001
- **Acceptance Criteria**:
  - Candidate input is validated and sanitized at API boundary.
  - CV upload only accepts PDF/DOCX and rejects invalid or unsafe files.
  - Error responses do not expose sensitive internal details.
  - Logging avoids sensitive candidate personal data.

### ATS-S2-05

- **Title**: Add duplicate-application rule
- **Type**: Feature
- **Priority**: Should
- **Estimate**: 2
- **Dependencies**: ATS-S2-02
- **Description**: Prevent multiple applications for the same candidate-job pair.
- **Acceptance Criteria**:
  - Duplicate applications are blocked.
  - Rule is tested at domain and endpoint levels.

---

## Sprint 3 - Evaluation and Interviews

### ATS-S3-01

- **Title**: Model evaluation stages and transition policy
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S2-03
- **Description**: Add stage-based evaluation model and transition constraints.
- **Acceptance Criteria**:
  - Stage transitions are explicitly controlled.
  - Business rules are tested.

### ATS-S3-02

- **Title**: Implement interview scheduling use cases
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S3-01
- **Description**: Add assign, schedule, and reschedule interview workflows.
- **Acceptance Criteria**:
  - Interview can be scheduled and rescheduled.
  - Scheduling validations are enforced.

### ATS-S3-03

- **Title**: Persist interview feedback
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 3
- **Dependencies**: ATS-S3-02
- **Description**: Store and retrieve feedback per interview stage.
- **Acceptance Criteria**:
  - Feedback is linked to interview and candidate.
  - Feedback retrieval endpoint works.

### ATS-S3-04

- **Title**: Build frontend evaluation pipeline board
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S3-01, ATS-S3-02
- **Description**: Create stage-based UI pipeline with candidate progression.
- **Acceptance Criteria**:
  - Candidates are grouped by stage.
  - Stage changes are reflected after updates.

### ATS-S3-05

- **Title**: Add integration tests for interviews
- **Type**: Test
- **Priority**: Should
- **Estimate**: 3
- **Dependencies**: ATS-S3-02, ATS-S3-03
- **Description**: Cover scheduling and feedback persistence with integration tests.
- **Acceptance Criteria**:
  - Tests verify scheduling, rescheduling, and feedback persistence.

---

## Sprint 4 - Hiring Decision and Offer

### ATS-S4-01

- **Title**: Implement final decision use cases
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S3-01
- **Description**: Add approve/reject decision with mandatory reason where applicable.
- **Acceptance Criteria**:
  - Final decision is stored with metadata.
  - Decision constraints are validated and tested.

### ATS-S4-02

- **Title**: Implement offer lifecycle management
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S4-01
- **Description**: Add offer creation and status updates (`sent`, `accepted`, `declined`).
- **Acceptance Criteria**:
  - Offer lifecycle endpoints are functional.
  - Status flow is fully tested.

### ATS-S4-03

- **Title**: Add domain audit events
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 3
- **Dependencies**: ATS-S4-01, ATS-S4-02
- **Description**: Record who/when/what for critical lifecycle transitions.
- **Acceptance Criteria**:
  - Core transitions generate audit records.
  - Audit data is queryable.

### ATS-S4-04

- **Title**: Build frontend decision and offer tracking
- **Type**: Feature
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S4-01, ATS-S4-02
- **Description**: Add UI for final decision and offer state visibility.
- **Acceptance Criteria**:
  - Recruiter can register decision in UI.
  - Offer state is visible and updated in UI.

### ATS-S4-05

- **Title**: Add role-based decision restrictions
- **Type**: Feature
- **Priority**: Should
- **Estimate**: 2
- **Dependencies**: ATS-S4-01
- **Description**: Restrict decision actions to authorized roles.
- **Acceptance Criteria**:
  - Unauthorized users cannot perform decision actions.
  - Access control has automated tests.

---

## Sprint 5 - Stabilization and Release Readiness

### ATS-S5-01

- **Title**: Build critical path regression suite
- **Type**: Test
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: ATS-S4-04
- **Description**: Cover full ATS flow in automated regression tests.
- **Acceptance Criteria**:
  - End-to-end critical path tests are stable.
  - Regressions block release in CI.

### ATS-S5-02

- **Title**: Harden error handling and structured logging
- **Type**: Tech
- **Priority**: Must
- **Estimate**: 5
- **Dependencies**: None
- **Description**: Standardize error responses and adopt structured logs.
- **Story Link**: US-ATS-001 (error handling consistency)
- **Acceptance Criteria**:
  - Error responses are consistent across endpoints.
  - Logs include correlation/context fields.
  - Candidate intake errors provide user-safe messages without leaking sensitive data.

### ATS-S5-03

- **Title**: Finalize API docs and runbook
- **Type**: Docs
- **Priority**: Must
- **Estimate**: 3
- **Dependencies**: ATS-S5-01, ATS-S5-02
- **Description**: Document final API contracts and release operations.
- **Acceptance Criteria**:
  - API docs reflect actual behavior.
  - Runbook covers deploy and rollback steps.

### ATS-S5-04

- **Title**: Validate listing/filter performance baseline
- **Type**: Test
- **Priority**: Should
- **Estimate**: 3
- **Dependencies**: ATS-S2-03, ATS-S3-04
- **Description**: Measure baseline performance for key query screens.
- **Acceptance Criteria**:
  - Baseline metrics are captured and documented.
  - No major bottleneck remains in MVP paths.

### ATS-S5-05

- **Title**: Improve frontend resilience (error boundaries)
- **Type**: Tech
- **Priority**: Should
- **Estimate**: 2
- **Dependencies**: ATS-S4-04
- **Description**: Add resilient UI fallbacks for runtime errors.
- **Story Link**: US-ATS-001 (frontend error/fallback UX)
- **Acceptance Criteria**:
  - Runtime crashes in key views show fallback states.
  - Error boundary behavior is tested.
  - Candidate form displays recoverable fallback UI on unexpected failures.

---

## Backlog Parking Lot (Won't now)

- **ATS-BL-01**: Candidate bulk import from CSV/ATS providers
- **ATS-BL-02**: Calendar provider integration (Google/Outlook)
- **ATS-BL-03**: Electronic signature for offers
- **ATS-BL-04**: Full load testing platform

## Ready-to-Start Checklist (Per Ticket)

- Scope is one clear business outcome.
- API contract change is explicit (if any).
- Test plan is defined before implementation.
- Dependencies are identified.
- Acceptance criteria are testable.

