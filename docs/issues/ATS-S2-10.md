# ATS-S2-10 - Implement candidate intake backend and database model

## Metadata

- **Type**: Feature
- **Priority**: Must
- **Estimate**: 8
- **Story Link**: US-ATS-001
- **Dependencies**: ATS-S2-01, ATS-S2-11

## [original]

### Summary

Implement backend use cases, API endpoints, and database modeling needed to process candidate intake form submissions and persist candidate data.

### Description

Extend backend candidate capabilities with:

- domain/application logic for candidate creation
- API endpoint for candidate intake (`POST /candidates`)
- Prisma/PostgreSQL schema updates for candidate profile fields
- upload metadata persistence for CV documents

Validation must ensure required fields and valid email format. The implementation must follow DDD layering and TDD workflow.

### Acceptance Criteria

1. Database model supports all candidate profile fields from the intake form.
2. `POST /candidates` validates and persists candidate data correctly.
3. Candidate record can be linked with CV upload metadata.
4. API returns consistent success and validation error responses.
5. Unit and integration tests cover happy path and validation failure scenarios.

## [enhanced]

### Product and Functional Scope

Implement backend capabilities required by recruiter candidate intake:

1. Create candidate with required personal/professional fields.
2. Persist candidate profile in PostgreSQL through Prisma.
3. Support linkage to CV document metadata.
4. Return deterministic API responses for success and validation failures.

### Domain and Data Modeling Scope

Define or extend domain entities and persistence models:

- `Candidate`
  - `id`
  - `firstName`
  - `lastName`
  - `email` (unique)
  - `phone`
  - `address` (nullable)
  - `education` (nullable)
  - `workExperience` (nullable)
  - `createdAt`
  - `updatedAt`
- `CandidateDocument` (if not already modeled)
  - `id`
  - `candidateId` (FK -> Candidate)
  - `fileName`
  - `mimeType`
  - `storagePath` or `storageKey`
  - `createdAt`

### API Contract Requirements

#### Endpoint 1 - Create Candidate

- `POST /candidates`
- Request body (JSON):
  - `firstName`: string (required)
  - `lastName`: string (required)
  - `email`: string (required, email format)
  - `phone`: string (required)
  - `address`: string (optional)
  - `education`: string (optional)
  - `workExperience`: string (optional)
- Responses:
  - `201` candidate created
  - `400` validation error
  - `409` duplicated email candidate
  - `500` internal error with safe message

#### Endpoint 2 - Attach Candidate Document (if separate flow)

- `POST /candidates/{candidateId}/documents`
- Multipart upload or metadata registration (depending on architecture)
- Responses:
  - `201` document linked
  - `400` invalid file metadata/type
  - `404` candidate not found

### Validation and Business Rules

- Required fields must be present and non-empty.
- Email must be syntactically valid and unique per candidate.
- Phone must be normalized before persistence.
- Optional fields accept empty/nullable values.
- Document metadata must be linked only to existing candidates.

### Architecture and File-Level Scope

Implement using DDD layers in backend candidate context:

- `domain`
  - candidate entity/value objects
  - repository interface(s)
  - domain validation rules
- `application`
  - `CreateCandidateUseCase`
  - DTOs and mappers
- `infrastructure`
  - Prisma repository implementation
  - HTTP controller/route handler
  - request validation adapter

Suggested backend artifacts:

- Prisma schema and migration files
- candidate use case/service files
- candidate repository implementation
- candidate route/controller
- contract/validation schemas
- test files (unit + integration)

### Definition of Complete (Ticket Level)

- Prisma schema updated and migration applied successfully.
- Candidate create endpoint is available and documented.
- Candidate document linkage path is implemented or explicitly deferred with contract note.
- All business validations are enforced and tested.
- API docs are updated to match final request/response contracts.

### Acceptance Criteria

1. Candidate persistence model includes all required story fields.
2. `POST /candidates` persists valid payloads and returns `201`.
3. Invalid payloads return structured `400` responses with clear validation errors.
4. Duplicate candidate email returns `409`.
5. Candidate-document relationship exists and supports CV metadata linkage.
6. Endpoint behavior is documented and aligned with implemented contracts.
7. Unit and integration tests pass in CI.

### Test Plan

- **Unit tests**
  - candidate creation rules
  - email uniqueness and format checks
  - required field validation
- **Integration tests**
  - `POST /candidates` success and failure cases
  - duplicate email conflict flow
  - candidate-document linking behavior
- **Contract tests**
  - request/response structure validation for expected status codes

### Non-Functional Requirements

- Security: validation and sanitization at API boundary.
- Privacy: no sensitive candidate data leaked in logs/errors.
- Performance: candidate creation endpoint should remain responsive under normal recruitment load.
- Maintainability: domain logic isolated from transport/persistence details.

