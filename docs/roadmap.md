# LTI ATS Roadmap

## Purpose

This roadmap defines the phased delivery plan for the LTI Talent Tracking System (ATS), aligned with DDD, TDD, and SOLID principles.

## Planning Assumptions

- Team works in small, incremental changes.
- New functionality follows Test-Driven Development.
- Domain logic remains isolated from framework and infrastructure concerns.
- Dates are estimates and can be adapted based on team capacity.

## Milestone Overview

- **Phase 0 (Week 1):** Foundation and engineering baseline
- **Phase 1 (Weeks 2-3):** Jobs and applications MVP
- **Phase 2 (Weeks 4-5):** Evaluation and interviews
- **Phase 3 (Weeks 6-7):** Hiring decision and offer workflow
- **Phase 4 (Week 8):** Hardening, quality, and release readiness

---

## Phase 0 - Foundation and Engineering Baseline (Week 1)

### Goals

- Establish backend modular structure by bounded contexts.
- Standardize TDD workflow and testing templates.
- Enable CI quality gates for lint, tests, and build.
- Define initial API and domain naming conventions.

### Scope

- Create backend folders by contexts: `jobs`, `candidates`, `applications`.
- Set layer boundaries: `domain`, `application`, `infrastructure`.
- Add project test conventions and baseline examples.
- Configure CI pipeline for frontend and backend.

### Deliverables

- Initial DDD folder structure and module boundaries.
- Baseline tests running in CI.
- Updated docs for coding workflow and branch quality checks.

### Acceptance Criteria

- CI pipeline is green (`lint`, `test`, `build`).
- At least one end-to-end sample flow is covered with automated tests.
- Team can create a new use case following the same template.

---

## Phase 1 - Jobs and Applications MVP (Weeks 2-3)

### Goals

- Deliver the first end-to-end ATS flow from job posting to application review.

### Scope

- Job posting lifecycle:
  - create job
  - edit job
  - publish job
  - close job
- Candidate and application flow:
  - create candidate profile
  - submit application to a job
  - list applications by job
- Application status management:
  - `received`
  - `in_review`
  - `rejected`
  - `hired`
- Frontend pages:
  - jobs list/details
  - applications list/details

### Deliverables

- API endpoints for jobs, candidates, and applications.
- Domain rules and use cases with unit tests.
- Frontend screens supporting the full MVP journey.

### Acceptance Criteria

- User can complete flow: create job -> submit application -> update status.
- Domain transition rules are validated by tests.
- Swagger/OpenAPI documentation reflects delivered endpoints.

---

## Phase 2 - Evaluation and Interviews (Weeks 4-5)

### Goals

- Introduce structured candidate evaluation and interview planning.

### Scope

- Evaluation stages (example):
  - screening
  - technical interview
  - cultural interview
- Interview scheduling:
  - assign interviewer
  - set date/time
  - record feedback
- Workflow constraints:
  - enforce valid stage transitions
  - prevent invalid state moves
- Frontend:
  - pipeline board by stage
  - interview details and feedback forms

### Deliverables

- New use cases and endpoints for interviews and stage management.
- Validation rules for transition consistency.
- UI workflow for stage progression and interview feedback.

### Acceptance Criteria

- Candidate progression is traceable across all evaluation stages.
- Invalid transitions are blocked and tested.
- Interview scheduling and feedback are persisted and visible in UI.

---

## Phase 3 - Hiring Decision and Offer Workflow (Weeks 6-7)

### Goals

- Complete the ATS lifecycle from candidate intake to final decision.

### Scope

- Final decision process:
  - approve candidate
  - reject candidate with reason
- Offer workflow:
  - create offer
  - track offer status (`sent`, `accepted`, `declined`)
- Auditing:
  - record key domain events (who/when/what)
- Frontend:
  - final decision panel
  - offer tracking view

### Deliverables

- Hiring decision use cases and endpoints.
- Offer management APIs and UI screens.
- Audit trail for key lifecycle transitions.

### Acceptance Criteria

- End-to-end hiring flow works for accepted and declined outcomes.
- Decision and offer changes are auditable.
- Critical journey is covered by integration and behavior tests.

---

## Phase 4 - Hardening and Release Readiness (Week 8)

### Goals

- Improve reliability, observability, and production readiness.

### Scope

- Expand tests for critical and edge scenarios.
- Improve logs and error handling strategy.
- Validate list/filter performance for core pages.
- Final review of API docs and operational runbooks.

### Deliverables

- Increased automated coverage for critical modules.
- Structured logging and improved error reporting.
- Updated deployment and operations notes.

### Acceptance Criteria

- No high-severity known defects for MVP scope.
- CI remains stable for consecutive merges.
- Team can deploy and validate core flows consistently.

---

## Definition of Done (All Phases)

- New behavior starts with failing tests (TDD).
- Unit/integration tests pass locally and in CI.
- Linting and build pass.
- API contracts and docs are updated.
- Domain logic is not coupled to transport or ORM details.
- Changes are small, reviewable, and traceable.

## Suggested Delivery Metrics

- Lead time per user story.
- Cycle time per pull request.
- Escaped defects per phase.
- Test pass rate in CI.
- Domain test coverage on critical use cases.

## Risk Register (Initial)

- **Risk:** scope growth across phases.
  - **Mitigation:** keep strict acceptance criteria and prioritize MVP flow.
- **Risk:** weak boundaries between domain and infrastructure.
  - **Mitigation:** enforce repository interfaces and architecture review in PR.
- **Risk:** unstable tests slowing delivery.
  - **Mitigation:** deterministic test setup and clear separation of unit vs integration tests.

## Next Step

Break each phase into implementation tickets with:

- user story
- domain impact
- API contract impact
- test plan
- acceptance criteria

