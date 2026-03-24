# Frontend Implementation Plan: ATS-S2-09 Candidate Creation Form UI

## 1. Overview

This plan defines how to implement the recruiter-facing candidate creation flow from the dashboard entry point to post-submit feedback, using a component-based React architecture with a clear separation between UI, validation, and API service responsibilities.  
Given the current frontend baseline (default CRA app), the implementation creates the minimum scalable structure needed for routing, form handling, accessibility, and automated test coverage.

## 2. Architecture Context

- **Components/services involved**
  - `App` and route wiring for dashboard and candidate form pages.
  - `RecruiterDashboardPage` with visible `Add Candidate` action.
  - `CandidateCreatePage` orchestrating submit flow and feedback states.
  - `CandidateForm` for controlled inputs, validation rendering, and submit interaction.
  - `candidateService` for `POST /candidates` and optional CV upload workflow.
  - `candidateValidation` schema utilities for client-side validation.
- **Files referenced**
  - Existing: `frontend/src/App.tsx`, `frontend/src/tests/App.test.tsx`, `frontend/package.json`.
  - New/updated target areas: `frontend/src/pages/`, `frontend/src/components/`, `frontend/src/services/`, `frontend/src/validation/`, `frontend/src/types/`, `frontend/src/tests/`, and optional `frontend/cypress/e2e/`.
- **Routing considerations**
  - Add explicit routes for recruiter dashboard and candidate creation.
  - Keep create form reachable from dashboard in one click.
  - Support user next actions after success (`View Candidate` or `Add Another`) via route navigation or form reset.
- **State management approach**
  - Local state with React hooks in page/form components.
  - Separate transient UI state: `isSubmitting`, `submitSuccess`, `globalError`, and field-level validation errors.
  - Keep form data persistent in component state during API validation or network failures.

## 3. Implementation Steps

### Step 0: Create Feature Branch
- **Action**: Create and switch to a frontend feature branch before any code changes.
- **Branch Naming**: `feature/ats-s2-09-frontend` (required).
- **Implementation Steps**:
  1. Checkout base branch (`main` or team base branch).
  2. Pull latest changes.
  3. Create and switch: `git checkout -b feature/ats-s2-09-frontend`.
  4. Verify active branch with `git branch`.
- **Notes**: Mandatory first step according to frontend workflow rules.

### Step 1: Add Frontend Dependencies and Baseline Configuration
- **File**: `frontend/package.json`
- **Action**: Add required libraries for routing, API, UI components, and schema validation.
- **Function/Component Signature**: N/A
- **Implementation Steps**:
  1. Add `react-router-dom`, `axios`, `react-bootstrap`, `bootstrap`, and `zod`.
  2. Keep TypeScript and testing dependencies aligned with existing CRA setup.
  3. Install dependencies and ensure lockfile is updated.
- **Dependencies**:
  - Runtime: `react-router-dom`, `axios`, `react-bootstrap`, `bootstrap`, `zod`.
- **Implementation Notes**:
  - Keep scripts compatible with current project strategy.
  - Use English-only artifact names/messages.

### Step 2: Introduce Core Types and Validation Schema
- **File**: 
  - `frontend/src/types/candidate.ts` (new)
  - `frontend/src/validation/candidateValidation.ts` (new)
- **Action**: Define candidate payload and validation contract.
- **Function/Component Signature**:
  - `export type CandidateCreateInput = { ... }`
  - `export const candidateCreateSchema = z.object({ ... })`
  - `export type CandidateValidationErrors = Partial<Record<keyof CandidateCreateInput, string>>`
- **Implementation Steps**:
  1. Define typed input fields matching ticket contract (`firstName`, `lastName`, `email`, `phone`, `address`, `education`, `workExperience`, `cvFile`).
  2. Implement max lengths and required rules in schema.
  3. Add email format validation and file extension checks for `.pdf` / `.docx`.
  4. Add helper to convert schema issues to field-level UI error map.
- **Dependencies**:
  - `zod`.
- **Implementation Notes**:
  - Keep validation and UI concerns separate.
  - Do not include server/internal trace details in user messages.

### Step 3: Implement Candidate API Service Layer
- **File**: `frontend/src/services/candidateService.ts` (new)
- **Action**: Centralize candidate creation and optional CV upload API calls.
- **Function/Component Signature**:
  - `createCandidate(payload: CandidateCreateRequest): Promise<CandidateCreateResponse>`
  - `uploadCandidateDocument(candidateId: string, file: File): Promise<void>`
  - `createCandidateWithOptionalCv(input: CandidateCreateInput): Promise<CandidateCreateResult>`
- **Implementation Steps**:
  1. Configure API base URL via environment variable with safe fallback.
  2. Implement `POST /candidates`.
  3. If file exists and backend requires separate endpoint, call `POST /candidates/{candidateId}/documents`.
  4. Normalize API errors into typed error model for UI handling:
     - Validation (4xx) -> field/global recoverable errors.
     - Server/network (5xx/timeouts) -> global retryable error.
     - Upload errors -> file-specific message.
- **Dependencies**:
  - `axios`
- **Implementation Notes**:
  - Avoid logging candidate PII.
  - Expose user-safe error messages only.

### Step 4: Build Candidate Form Component (Controlled Inputs + Accessibility)
- **File**: `frontend/src/components/candidates/CandidateForm.tsx` (new)
- **Action**: Implement reusable controlled form with inline validation feedback.
- **Function/Component Signature**:
  - `type CandidateFormProps = { initialValues; onSubmit; submitting; fieldErrors; globalError; successMessage; }`
  - `const CandidateForm: React.FC<CandidateFormProps>`
- **Implementation Steps**:
  1. Add all required fields and optional text areas with max lengths.
  2. Add CV file input limited to `.pdf,.docx`.
  3. Wire controlled state updates and call validation on submit.
  4. Render field errors associated with inputs (`aria-describedby`, invalid state attributes).
  5. Disable submit while submitting and show loading feedback.
  6. Preserve user-entered values on API validation or server/network error.
- **Dependencies**:
  - `react-bootstrap` components (`Form`, `Button`, `Alert`, `Container`, `Row`, `Col`).
- **Implementation Notes**:
  - All controls require visible labels.
  - Ensure keyboard navigation and focus visibility.

### Step 5: Create Candidate Creation Page and Flow Orchestration
- **File**: `frontend/src/pages/CandidateCreatePage.tsx` (new)
- **Action**: Coordinate form state, submit workflow, and user feedback actions.
- **Function/Component Signature**:
  - `const CandidateCreatePage: React.FC = () => { ... }`
- **Implementation Steps**:
  1. Own page-level state (`isSubmitting`, `globalError`, `successState`, `fieldErrors`).
  2. Validate client-side before sending requests.
  3. Invoke service workflow and map results to UI states.
  4. Show success confirmation with explicit next actions:
     - `View Candidate` (navigates to candidate detail route placeholder or existing route).
     - `Add Another` (reset form to pristine).
  5. Handle error paths without data loss.
- **Dependencies**:
  - `react-router-dom` (`useNavigate`).
- **Implementation Notes**:
  - Keep page orchestration logic out of service and out of low-level form field rendering.

### Step 6: Add Recruiter Dashboard Entry Point and Routing
- **File**:
  - `frontend/src/pages/RecruiterDashboardPage.tsx` (new)
  - `frontend/src/App.tsx` (update)
- **Action**: Make form reachable in one interaction from dashboard.
- **Function/Component Signature**:
  - `const RecruiterDashboardPage: React.FC = () => { ... }`
  - App routes with `BrowserRouter`, `Routes`, `Route`.
- **Implementation Steps**:
  1. Replace starter CRA content with app shell + routes.
  2. Add dashboard route with visible `Add Candidate` action.
  3. Add create route rendering `CandidateCreatePage`.
  4. Confirm route transitions and back navigation behavior.
- **Dependencies**:
  - `react-router-dom`.
- **Implementation Notes**:
  - Use semantic headings and accessible button/link labels.

### Step 7: Add Unit/Component and Interaction Tests
- **File**:
  - `frontend/src/tests/CandidateForm.test.tsx` (new)
  - `frontend/src/tests/CandidateCreatePage.test.tsx` (new)
  - `frontend/src/tests/App.test.tsx` (update/replace starter test)
- **Action**: Cover acceptance criteria and error behavior in automated tests.
- **Function/Component Signature**:
  - `describe('CandidateForm', () => { ... })`
  - `describe('CandidateCreatePage', () => { ... })`
- **Implementation Steps**:
  1. Test rendering of all fields + associated labels.
  2. Test required-field and email-format client validation.
  3. Test successful submit and success feedback actions.
  4. Test API validation error mapping to field/global messages.
  5. Test server/network failure global retryable error.
  6. Test file input restrictions and upload error handling behavior.
- **Dependencies**:
  - Existing Testing Library stack; add mocks for service layer.
- **Implementation Notes**:
  - Prefer behavior-oriented tests over implementation details.

### Step 8: Add Cypress E2E Coverage (If Cypress Is Configured)
- **File**: `frontend/cypress/e2e/candidates-create.cy.ts` (new, conditional)
- **Action**: Validate full user flow from dashboard to form submission in browser-level test.
- **Function/Component Signature**:
  - `describe('Candidate creation flow', () => { ... })`
- **Implementation Steps**:
  1. Add e2e happy path for candidate creation.
  2. Add e2e validation failure path (missing required/email invalid).
  3. Add e2e network/server failure path with retryable message.
  4. Add viewport checks for mobile/tablet/desktop responsiveness.
- **Dependencies**:
  - Existing Cypress setup (if present in current repo tooling).
- **Implementation Notes**:
  - Use stable selectors (`data-testid`) for robust tests.

### Step 9: Update Technical Documentation
- **Action**: Update docs impacted by frontend flow, validation, dependencies, and testing.
- **Implementation Steps**:
  1. Review all implemented changes.
  2. Update relevant standards/docs (routing, frontend conventions, test approach, new dependencies).
  3. Ensure documentation remains in English and consistent style.
  4. Verify docs reflect final behavior and API expectations.
  5. Record which docs were updated and why.
- **References**:
  - `ai-specs/specs/documentation-standards.mdc`
  - `ai-specs/specs/frontend-standards.mdc`
- **Notes**: Mandatory completion step before considering ticket done.

## 4. Implementation Order

1. Step 0 - Create feature branch.
2. Step 1 - Add dependencies and baseline config.
3. Step 2 - Create candidate types and validation schema.
4. Step 3 - Implement candidate service layer.
5. Step 4 - Build controlled accessible `CandidateForm`.
6. Step 5 - Implement `CandidateCreatePage` orchestration.
7. Step 6 - Add dashboard entry point and route wiring.
8. Step 7 - Add unit/component/interaction tests.
9. Step 8 - Add Cypress e2e coverage (if configured).
10. Step 9 - Update technical documentation.

## 5. Testing Checklist

- [ ] Candidate form includes all required fields and optional CV input.
- [ ] Required-field and email validations run before submit.
- [ ] Max length constraints enforce UI contract limits.
- [ ] Success flow shows confirmation and next actions.
- [ ] Validation errors map to field-level/global UI messages.
- [ ] Network/server failures show safe retryable global message.
- [ ] Upload errors show file-specific message while preserving form data.
- [ ] Keyboard navigation works across all inputs and actions.
- [ ] Responsive layout verified for mobile/tablet/desktop.
- [ ] Automated tests pass in CI.

## 6. Error Handling Patterns

- Use a normalized frontend error model from service layer to avoid scattering API-shape logic in components.
- Treat 4xx validation errors as recoverable and map to specific fields where possible.
- Treat 5xx/network/timeout errors as global retryable errors with non-technical messages.
- Keep form state intact on failures to prevent user data loss.
- Never render backend stack traces or raw internal server messages.

## 7. UI/UX Considerations

- Use React Bootstrap layout primitives for responsive composition (`Container`, `Row`, `Col`).
- Provide explicit labels, helper text, and accessible error associations per field.
- Maintain clear call-to-action hierarchy: primary submit, secondary navigation/reset.
- Display progress/disabled states during submit to prevent duplicate requests.
- Ensure touch-friendly spacing and readable form layout on smaller breakpoints.

## 8. Dependencies

- `react-router-dom` for route navigation.
- `axios` for API communication.
- `react-bootstrap` + `bootstrap` for UI and responsive components.
- `zod` for schema-based validation.
- Existing `@testing-library/*` stack for unit/component tests.
- Existing Cypress tooling for e2e (if enabled in this branch/repo state).

## 9. Notes

- All technical artifacts (code, docs, test names, user-facing strings in repo) must remain in English.
- Follow TDD flow: write failing tests before implementing behavior in each step.
- Keep changes incremental and focused; avoid mixing unrelated refactors.
- Respect privacy constraints: never log candidate PII in client console.
- Prefer new frontend code in TypeScript, consistent with current `App.tsx` baseline.

## 10. Next Steps After Implementation

- Align with backend contract verification for `POST /candidates` and optional upload endpoint behavior.
- Execute full CI test suite and fix flaky selectors/states before merge.
- Prepare PR with acceptance criteria traceability in description.
- Request review focused on validation, accessibility, and error-state resilience.

## 11. Implementation Verification

- **Code Quality**
  - [ ] TypeScript compiles cleanly.
  - [ ] Lint/test commands pass.
- **Functionality**
  - [ ] Dashboard entry point opens candidate creation form in one interaction.
  - [ ] Happy path candidate creation works end-to-end.
  - [ ] Error paths preserve user data and present clear messages.
- **Testing**
  - [ ] Unit/component tests cover field rendering, validation, submit states.
  - [ ] Interaction tests cover success and failure outcomes.
  - [ ] E2E tests cover critical flow (if Cypress enabled).
- **Integration**
  - [ ] API payload/response mapping matches backend contract.
  - [ ] Optional CV upload flow behaves correctly when present.
- **Documentation updates completed**
  - [ ] Relevant technical docs updated and consistent with implementation.
