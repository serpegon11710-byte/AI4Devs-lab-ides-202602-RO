# Backend Implementation Plan: ATS-S2-10 Candidate Intake Backend and Database Model

## 1. Overview

This plan defines the backend implementation needed to support recruiter candidate intake with a DDD layered architecture (Domain, Application, Presentation, Infrastructure) and TDD workflow.  
Because the current backend baseline is minimal (`index.ts` + base Prisma `User` model), the plan introduces a scalable candidate module with explicit validation, repository abstraction, Prisma persistence, and deterministic API responses.

## 2. Architecture Context

- **Layers involved**
  - **Domain**: candidate entity contracts, repository interface, domain-level errors.
  - **Application**: create candidate use case + input validation + normalization.
  - **Presentation**: Express controller/route and HTTP response mapping.
  - **Infrastructure**: Prisma schema/migration and Prisma repository implementation.
- **Current baseline constraints**
  - Existing backend has only root route and generic 500 handler.
  - Existing Prisma schema includes only `User`.
  - Candidate endpoints and models do not exist yet.
- **Target backend areas**
  - `backend/prisma/schema.prisma`
  - `backend/src/domain/*`
  - `backend/src/application/*`
  - `backend/src/presentation/*`
  - `backend/src/routes/*`
  - `backend/src/infrastructure/*`
  - `backend/src/tests/*`

## 3. Implementation Steps

### Step 0: Create Feature Branch
- **Action**: Create and switch to backend branch before any implementation.
- **Branch Naming**: `feature/ats-s2-10-backend` (required; do not keep generic ticket branch).
- **Implementation Steps**:
  1. Checkout base branch (`main` or team base branch).
  2. Pull latest changes from origin.
  3. Create and switch branch: `git checkout -b feature/ats-s2-10-backend`.
  4. Verify active branch with `git branch`.
- **Notes**: Mandatory first step per backend standards development workflow.

### Step 1: Define Prisma Candidate Data Model
- **File**: `backend/prisma/schema.prisma`
- **Action**: Add candidate persistence model and document linkage model.
- **Function Signature**: N/A
- **Implementation Steps**:
  1. Add `Candidate` model with fields:
     - `id` (autoincrement primary key)
     - `firstName`, `lastName`, `email` (unique), `phone`
     - `address`, `education`, `workExperience` as nullable fields
     - `createdAt`, `updatedAt` timestamps
  2. Add `CandidateDocument` model with fields:
     - `id`, `candidateId` FK to `Candidate`
     - `fileName`, `mimeType`, `storageKey` (or `storagePath`)
     - `createdAt`
  3. Add relation `Candidate.documents`.
  4. Keep naming conventions and indexes aligned with Prisma/PostgreSQL best practices.
- **Dependencies**:
  - Prisma ORM and PostgreSQL datasource.
- **Implementation Notes**:
  - Keep `email` unique for conflict detection (`409` mapping).
  - Use nullable optional fields exactly per API contract.

### Step 2: Generate and Review Migration
- **File**: `backend/prisma/migrations/*` (generated)
- **Action**: Create migration for the new schema.
- **Function Signature**: N/A
- **Implementation Steps**:
  1. Run migration command with descriptive name (`candidate_intake_models`).
  2. Review generated SQL for constraints, FK, and unique index.
  3. Run `prisma generate` to refresh client.
  4. Validate migration can run in local environment.
- **Dependencies**:
  - `npx prisma migrate dev`
  - `npm run prisma:generate`
- **Implementation Notes**:
  - Migration file is source-controlled and required for CI reproducibility.

### Step 3: Add Domain Contracts and Errors
- **File**:
  - `backend/src/domain/models/candidate.ts` (new)
  - `backend/src/domain/models/candidateDocument.ts` (new)
  - `backend/src/domain/repositories/candidateRepository.ts` (new)
  - `backend/src/domain/errors/*` (new)
- **Action**: Establish domain types and repository abstraction for candidate creation flow.
- **Function Signature**:
  - `interface CandidateRepository { findByEmail(email: string): Promise<Candidate | null>; create(candidate: CandidateCreateData): Promise<Candidate>; attachDocument(...): Promise<CandidateDocument>; }`
- **Implementation Steps**:
  1. Define typed candidate aggregate model (data-centric or class-based, matching existing style decision).
  2. Define repository interface for candidate and optional document operations.
  3. Add domain errors: `DuplicateCandidateEmailError`, `CandidateNotFoundError`, `ValidationError`.
  4. Keep domain independent from Express and Prisma-specific details.
- **Dependencies**:
  - TypeScript strict types.
- **Implementation Notes**:
  - Domain errors are later mapped to HTTP status codes in presentation.

### Step 4: Implement Input Validation and Normalization
- **File**:
  - `backend/src/application/validator.ts` (create if missing)
  - or `backend/src/application/validators/candidateValidator.ts` (new)
- **Action**: Validate create-candidate payload before use case execution.
- **Function Signature**:
  - `validateCreateCandidateInput(input: unknown): CreateCandidateInput`
- **Implementation Steps**:
  1. Validate required non-empty fields: `firstName`, `lastName`, `email`, `phone`.
  2. Validate email syntax.
  3. Normalize phone (trim + canonical representation agreed by team).
  4. Convert empty optional strings to `null` for persistence consistency.
  5. Return structured validation error details for `400` responses.
- **Dependencies**:
  - Existing validation strategy in backend codebase (custom validator or schema library already in project).
- **Implementation Notes**:
  - Keep validation rules centralized (single source for request contract checks).

### Step 5: Implement CreateCandidate Use Case
- **File**: `backend/src/application/services/createCandidateUseCase.ts` (new)
- **Action**: Add application-layer orchestration for candidate creation.
- **Function Signature**:
  - `execute(input: CreateCandidateInput): Promise<Candidate>`
- **Implementation Steps**:
  1. Receive validated DTO.
  2. Check email uniqueness via repository.
  3. Throw domain conflict error if candidate already exists.
  4. Persist candidate through repository.
  5. Return created domain object (without leaking persistence internals).
- **Dependencies**:
  - Domain repository interface
  - Validation function
- **Implementation Notes**:
  - Keep use case free of Express/HTTP concerns.

### Step 6: Implement Prisma Repository
- **File**: `backend/src/infrastructure/repositories/prismaCandidateRepository.ts` (new)
- **Action**: Implement domain repository contract with Prisma.
- **Function Signature**:
  - `class PrismaCandidateRepository implements CandidateRepository`
- **Implementation Steps**:
  1. Implement `findByEmail`.
  2. Implement `create` for candidate persistence.
  3. Implement `attachDocument` (if document linking is included in this ticket scope).
  4. Map Prisma errors (`P2002`, `P2025`) to domain errors.
- **Dependencies**:
  - `@prisma/client`
  - `backend/src/infrastructure/prismaClient` or existing Prisma singleton/export strategy.
- **Implementation Notes**:
  - Keep DB-specific concerns inside infrastructure only.

### Step 7: Add HTTP Controller and Routes
- **File**:
  - `backend/src/presentation/controllers/candidateController.ts` (new)
  - `backend/src/routes/candidateRoutes.ts` (new)
  - `backend/src/index.ts` (update route registration and JSON middleware)
- **Action**: Expose candidate intake API endpoint.
- **Function Signature**:
  - `createCandidate(req: Request, res: Response, next: NextFunction): Promise<void>`
- **Implementation Steps**:
  1. Add `app.use(express.json())` in bootstrapping.
  2. Register `POST /candidates`.
  3. Parse and delegate request body to use case.
  4. Return `201` success response in consistent JSON structure.
  5. Handle validation conflict and unexpected errors through centralized error middleware.
- **Dependencies**:
  - Express router/controller types.
- **Implementation Notes**:
  - Avoid business logic in controller.
  - Response format must be deterministic across outcomes.

### Step 8: Define Error Response Mapping
- **File**:
  - `backend/src/middleware/errorHandler.ts` (new or extracted from `index.ts`)
  - `backend/src/domain/errors/*` (reuse)
- **Action**: Standardize API error payloads and status mapping.
- **Function Signature**:
  - `errorHandler(err, req, res, next): void`
- **Implementation Steps**:
  1. Map validation errors to `400`.
  2. Map duplicate email to `409`.
  3. Map candidate missing for document linking to `404`.
  4. Map unknown errors to `500` with safe message.
  5. Keep stack traces out of API responses; log internally only.
- **Dependencies**:
  - Express error middleware.
- **Implementation Notes**:
  - Use one shared JSON contract for all errors.

### Step 9: Add Candidate Document Linkage Path
- **File**:
  - `backend/src/application/services/attachCandidateDocumentUseCase.ts` (new, if included)
  - `backend/src/presentation/controllers/candidateDocumentController.ts` (new, if endpoint exposed)
  - `backend/src/routes/candidateRoutes.ts` (update)
- **Action**: Support metadata linkage for CV documents.
- **Function Signature**:
  - `attachDocument(candidateId: number, metadata: AttachCandidateDocumentInput): Promise<CandidateDocument>`
- **Implementation Steps**:
  1. Validate candidate ID and metadata fields.
  2. Confirm candidate exists before linking document.
  3. Persist linkage record.
  4. Return `201` response.
- **Dependencies**:
  - Candidate repository methods for lookup + attachment.
- **Implementation Notes**:
  - If upload binary handling is out-of-scope, implement metadata-only path and document explicit contract.

### Step 10: Write Unit Tests (TDD First)
- **File**:
  - `backend/src/application/services/createCandidateUseCase.test.ts` (new)
  - `backend/src/application/validators/candidateValidator.test.ts` (new)
  - `backend/src/infrastructure/repositories/prismaCandidateRepository.test.ts` (new)
- **Action**: Cover domain/application logic and repository mapping behavior.
- **Function Signature**: N/A
- **Implementation Steps**:
  1. Start with failing tests for create candidate happy path.
  2. Add failing tests for required fields and invalid email.
  3. Add failing tests for duplicate email conflict.
  4. Add tests for phone normalization.
  5. Add tests for Prisma error mapping.
- **Dependencies**:
  - Jest + mocked repository/Prisma client.
- **Implementation Notes**:
  - Follow AAA pattern and project naming conventions.

### Step 11: Write Integration Tests for Endpoints
- **File**:
  - `backend/src/tests/candidateRoutes.integration.test.ts` (new)
- **Action**: Validate endpoint contract and HTTP responses.
- **Function Signature**: N/A
- **Implementation Steps**:
  1. Test `POST /candidates` returns `201` for valid payload.
  2. Test `400` for invalid payload (missing required/invalid email).
  3. Test `409` for duplicated email.
  4. Test `500` safe error behavior.
  5. If implemented, test candidate-document linkage endpoint with `201/400/404`.
- **Dependencies**:
  - Supertest + app instance export strategy.
- **Implementation Notes**:
  - Keep tests isolated and deterministic.

### Step 12: Update API Documentation and Technical Docs
- **File**:
  - `ai-specs/specs/api-spec.yml`
  - `ai-specs/specs/data-model.md`
  - Any backend architecture docs impacted
- **Action**: Align docs with final implementation contract and data model.
- **Implementation Steps**:
  1. Document new endpoints (`POST /candidates` and document linkage if included).
  2. Document request/response payloads and error formats.
  3. Document new Prisma entities and relationships.
  4. Verify English-only documentation and consistency with standards.
- **References**:
  - `ai-specs/specs/documentation-standards.mdc`
  - `ai-specs/specs/backend-standards.mdc`
- **Notes**: Mandatory completion step.

## 4. Implementation Order

1. Step 0 - Create feature branch.
2. Step 1 - Define Prisma candidate data model.
3. Step 2 - Generate and review migration.
4. Step 3 - Add domain contracts and errors.
5. Step 4 - Implement input validation and normalization.
6. Step 5 - Implement create candidate use case.
7. Step 6 - Implement Prisma repository.
8. Step 7 - Add HTTP controller and routes.
9. Step 8 - Define error response mapping.
10. Step 9 - Add candidate document linkage path.
11. Step 10 - Write unit tests (TDD first).
12. Step 11 - Write integration tests.
13. Step 12 - Update API and technical documentation.

## 5. Testing Checklist

- [ ] Unit tests fail first, then pass after implementation (TDD evidence).
- [ ] `POST /candidates` returns `201` with expected success payload.
- [ ] Required field and invalid email validations return structured `400`.
- [ ] Duplicate email returns `409`.
- [ ] Phone normalization persists standardized value.
- [ ] Optional fields persist as `null` when empty.
- [ ] Candidate-document linkage behavior is tested (`201/400/404`) if implemented.
- [ ] Unhandled errors return safe `500` response without internal details.
- [ ] Full backend test suite passes in CI.

## 6. Error Response Format

Recommended consistent structure:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ]
  }
}
```

Status mapping:

- `400` -> `VALIDATION_ERROR`
- `404` -> `NOT_FOUND` (candidate missing for linkage path)
- `409` -> `CANDIDATE_EMAIL_CONFLICT`
- `500` -> `INTERNAL_ERROR` (safe generic message)

## 7. Partial Update Support

Not applicable for this ticket because scope is candidate creation and optional document linkage.  
If a future `PATCH /candidates/{id}` is introduced, define nullability/merge rules explicitly in a separate ticket.

## 8. Dependencies

- **Runtime**
  - `express`
  - `@prisma/client`
  - `dotenv`
- **Tooling**
  - `prisma` (migrations/client generation)
  - `jest`
  - `supertest`
  - `ts-jest`
- **Infrastructure**
  - PostgreSQL configured through `DATABASE_URL`

## 9. Notes

- All technical artifacts must remain in English (code, tests, docs, error messages).
- Keep changes incremental and isolated to ATS-S2-10 scope.
- Follow DDD separation strictly: no Prisma queries inside controllers/use cases.
- Do not expose candidate sensitive data in logs or error responses.
- Preserve deterministic response contracts to prevent frontend regressions.

## 10. Next Steps After Implementation

- Run full quality gates (`build`, tests, lint if configured).
- Validate endpoint contract with frontend integration (`ATS-S2-09` dependency alignment).
- Open PR with acceptance criteria traceability and migration notes.
- Request focused review on error mapping and schema design.

## 11. Implementation Verification

- **Code Quality**
  - [ ] TypeScript compiles without errors.
  - [ ] Linting (if configured) passes.
- **Functionality**
  - [ ] Candidate creation endpoint persists all required fields.
  - [ ] Optional fields and document linkage behave as defined.
- **Testing**
  - [ ] Unit tests cover happy path, validation, duplicate email, and error paths.
  - [ ] Integration tests cover endpoint status contracts.
- **Integration**
  - [ ] Prisma migration applies cleanly in local and CI environments.
  - [ ] API response schema matches documented contract.
- **Documentation updates completed**
  - [ ] API and data model docs reflect final implementation.
