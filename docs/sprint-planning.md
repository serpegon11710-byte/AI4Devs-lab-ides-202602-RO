# LTI ATS Sprint Planning

## Purpose

This document translates the roadmap into an actionable sprint plan with priorities, estimated capacity, and delivery checkpoints.

## Planning Model

- Sprint length: **2 weeks**
- Team baseline capacity: **20-24 story points per sprint** (adjust after Sprint 1 velocity)
- Priority method: **MoSCoW** (`Must`, `Should`, `Could`, `Won't now`)
- Quality gates per sprint: `lint`, `test`, `build`, updated API/docs

## Release Goal

Deliver an MVP ATS flow:

`create job -> receive applications -> evaluate candidates -> schedule interviews -> issue decision/offer`

---

## Sprint 1 - Foundation and First Vertical Slice

### Sprint Goal

Set the engineering baseline and deliver the first tested vertical slice for jobs.

### Capacity Plan

- Target: **20 points**
- Allocation:
  - 8 pts architecture and setup
  - 8 pts core job flow
  - 4 pts test and CI stabilization

### MoSCoW Backlog

- **Must**
  - Backend DDD module skeleton (`jobs`, `candidates`, `applications`)
  - First use case template with TDD example
  - CI pipeline for backend/frontend (`lint`, `test`, `build`)
  - Job creation endpoint + domain tests
- **Should**
  - Job listing endpoint with pagination baseline
  - Frontend jobs list page
- **Could**
  - Basic API contract tests
- **Won't now**
  - Advanced search/filtering

### Dependencies

- Prisma schema agreement for `Job`
- API request/response contract definition

### Sprint Exit Criteria

- Team can create new use cases using shared template.
- Jobs can be created and listed from UI.
- CI is green and stable.

---

## Sprint 2 - Applications MVP

### Sprint Goal

Complete the candidate application journey for open jobs.

### Capacity Plan

- Target: **22 points**
- Allocation:
  - 12 pts application and candidate core behavior
  - 6 pts UI workflows
  - 4 pts integration testing

### MoSCoW Backlog

- **Must**
  - Candidate creation/update use cases
  - Application submission to job
  - Application status transitions (`received`, `in_review`, `rejected`, `hired`)
  - Frontend application form and status view
- **Should**
  - Prevent duplicate applications per candidate/job rule
  - Endpoint-level integration tests
- **Could**
  - Basic notifications placeholder
- **Won't now**
  - Bulk import of candidates

### Dependencies

- Finalized state transition rules
- Candidate identity constraints (email, profile uniqueness)

### Sprint Exit Criteria

- End-to-end flow works: create job -> submit application -> update status.
- Invalid transitions are rejected and tested.

---

## Sprint 3 - Evaluation Pipeline and Interviews

### Sprint Goal

Enable structured evaluation and interview scheduling.

### Capacity Plan

- Target: **24 points**
- Allocation:
  - 10 pts evaluation domain rules
  - 8 pts interview scheduling and feedback
  - 6 pts UI pipeline and tests

### MoSCoW Backlog

- **Must**
  - Evaluation stages model and transition policies
  - Interview scheduling use cases (assign, schedule, reschedule)
  - Interview feedback persistence
  - Pipeline view by stage in frontend
- **Should**
  - Validation for interviewer availability constraints
  - Integration tests for schedule and feedback
- **Could**
  - Calendar export placeholder
- **Won't now**
  - Full calendar provider integration

### Dependencies

- Interviewer user model assumptions
- Time zone handling policy

### Sprint Exit Criteria

- Candidate pipeline is visible and traceable.
- Interviews can be scheduled and feedback is stored.

---

## Sprint 4 - Hiring Decision and Offer

### Sprint Goal

Close the ATS lifecycle with hiring decisions and offer tracking.

### Capacity Plan

- Target: **20 points**
- Allocation:
  - 10 pts decision and offer domain logic
  - 6 pts UI decision/offer workflows
  - 4 pts regression hardening

### MoSCoW Backlog

- **Must**
  - Final hiring decision use cases with reason capture
  - Offer lifecycle (`sent`, `accepted`, `declined`)
  - Audit events for key transitions
  - Frontend decision and offer tracking pages
- **Should**
  - Access control rules for decision actions
  - Integration tests for accepted/declined branches
- **Could**
  - Offer template versioning baseline
- **Won't now**
  - Electronic signature integration

### Dependencies

- Role model for who can approve/reject
- Offer data contract (validity date, compensation fields)

### Sprint Exit Criteria

- Complete end-to-end ATS flow is operational.
- Audit trail covers core lifecycle events.

---

## Sprint 5 - Stabilization and Release Readiness

### Sprint Goal

Raise quality, reduce risk, and prepare for production-like release.

### Capacity Plan

- Target: **18 points**
- Allocation:
  - 8 pts quality and regression
  - 6 pts observability and resilience
  - 4 pts documentation and release checklist

### MoSCoW Backlog

- **Must**
  - Critical path regression suite
  - Error handling and logging hardening
  - Final API and runbook documentation
  - Release checklist with rollback plan
- **Should**
  - Performance checks for key listing/filter endpoints
  - Frontend error boundary improvements
- **Could**
  - Synthetic monitoring checklist
- **Won't now**
  - Full-scale load testing platform

### Dependencies

- Stable staging-like environment
- Baseline production configuration decisions

### Sprint Exit Criteria

- No high-severity known defects in MVP scope.
- Deployment process is documented and repeatable.

---

## Cross-Sprint Operational Rules

### DDD Guardrails

- Domain layer must not import Express, Prisma, or UI concerns.
- Repositories are interfaces in domain/application and implementations in infrastructure.
- Business rules are tested in unit tests first.

### TDD Guardrails

- New behavior starts with a failing test.
- Use Red-Green-Refactor in small increments.
- Bugs require a reproducing test before applying a fix.

### SOLID Guardrails

- Keep use cases focused on one business intent.
- Extend behavior through strategy/adapters before modifying stable domain code.
- Depend on abstractions at module boundaries.

## Suggested Metrics Dashboard

- Velocity per sprint (committed vs delivered points)
- Lead time per story
- CI pass rate
- Escaped defects per sprint
- Test coverage on critical use cases

## Sprint Ceremonies (Recommended)

- Sprint Planning: define goal, capacity, and MoSCoW scope
- Mid-sprint refinement: validate assumptions and unblock dependencies
- Sprint Review: demo end-to-end increments
- Retrospective: one process improvement action per sprint

## Replanning Rule

If a `Must` item is at risk:

1. Reduce `Could` first
2. Move `Should` items to next sprint
3. Keep sprint goal unchanged unless critical dependency blocks delivery

