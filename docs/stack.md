# LTI Technology Stack and Engineering Principles

## Purpose

This document defines the technology stack for the LTI (Talent Tracking System) project and explains how to apply DDD, TDD, and SOLID in day-to-day implementation.

## Current Baseline Stack

- **Frontend**: React + TypeScript (Create React App baseline)
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **API Documentation**: Swagger (`swagger-jsdoc`, `swagger-ui-express`)
- **Testing**:
  - Backend: Jest + Supertest
  - Frontend: Testing Library + Jest tooling
- **Local Infrastructure**: Docker Compose (PostgreSQL container)

## Recommended Target Stack (Incremental Evolution)

### Backend

- **Runtime and language**: Node.js LTS + TypeScript
- **Framework**: Express (keep current baseline) or NestJS (if stronger modularity/DI is needed)
- **Validation**: Zod (or `class-validator` if NestJS is adopted)
- **Persistence**: Prisma + PostgreSQL
- **Testing**: Jest + Supertest
- **Quality**: ESLint + Prettier
- **Observability**: structured logging (`pino`) + error tracking (Sentry)

### Frontend

- **Core**: React + TypeScript
- **Build tool**: Vite (recommended migration from CRA when planned)
- **Routing**: React Router
- **Server state**: TanStack Query
- **Forms and validation**: React Hook Form + Zod
- **Testing**: React Testing Library + Vitest (or keep Jest during transition)

### DevOps and Delivery

- **Containers**: Docker Compose for local services
- **CI**: GitHub Actions with lint + test + build pipelines
- **Environment management**: `.env` files with documented variables per app

## Architecture Rules for DDD

Organize the backend by bounded contexts and layers:

- **Suggested bounded contexts**:
  - `jobs`
  - `candidates`
  - `applications`
  - `interviews`
  - `hiring`
- **Layers per context**:
  - `domain`: entities, value objects, domain services, repository interfaces
  - `application`: use cases, command/query handlers, DTOs
  - `infrastructure`: Prisma repositories, external adapters, HTTP controllers
  - `interfaces` (optional split): REST handlers, mappers, request/response contracts

### DDD Implementation Guidelines

- Keep domain models independent from framework and ORM.
- Depend on interfaces in domain/application, not concrete infrastructure classes.
- Use explicit mappers between Prisma models and domain entities.
- Keep use cases focused on one business action each.

## TDD Workflow (Mandatory for New Functionality)

Apply the Red-Green-Refactor loop in small steps:

1. **Red**: write one failing test for the expected behavior.
2. **Green**: implement the smallest code change to pass the test.
3. **Refactor**: improve naming, structure, and duplication while keeping tests green.

### Backend Test Strategy

- **Unit tests** for domain rules and use cases.
- **Integration tests** for repository implementations and API endpoints.
- **Contract checks** for request/response schemas where relevant.

### Frontend Test Strategy

- **Component tests** for rendering and user interaction.
- **Behavior tests** for key user flows (job creation, application lifecycle, interview scheduling).
- Mock API boundaries consistently to keep tests deterministic.

## SOLID Application Rules

- **S - Single Responsibility**: one class/module per reason to change.
- **O - Open/Closed**: extend behavior with new strategies/adapters instead of modifying core logic.
- **L - Liskov Substitution**: keep interface contracts reliable for all implementations.
- **I - Interface Segregation**: use small, focused interfaces per use case.
- **D - Dependency Inversion**: high-level policies depend on abstractions, not frameworks/ORM details.

## Practical Conventions

- Keep all technical artifacts in English (code, docs, tests, comments).
- Prefer small pull requests with one functional change each.
- Add tests before implementation for each new behavior.
- Avoid leaking Prisma or HTTP concerns into domain code.
- Enforce linting, formatting, and test execution in CI.

## ATS Domain Priorities (Implementation Order)

Recommended implementation sequence to minimize coupling:

1. Job posting creation and publication lifecycle
2. Candidate profile and application intake
3. Application status transitions and review workflow
4. Interview planning/scheduling
5. Hiring decision and final offer workflow

Each step should include:
- domain model updates
- application use cases
- API endpoints
- frontend interactions
- automated tests

