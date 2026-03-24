# ATS-S2-11 - Enforce candidate data security and privacy controls

## Metadata

- **Type**: Tech
- **Priority**: Must
- **Estimate**: 5
- **Story Link**: US-ATS-001
- **Dependencies**: ATS-S2-10

## [original]

### Summary

Apply security and privacy controls to candidate intake, including safe input handling, secure upload validation, protected error responses, and data-safe logging.

### Description

Implement protections for candidate data across backend and frontend boundaries:

- input validation and sanitization at API boundary
- allowed CV formats limited to PDF/DOCX
- rejection of unsupported/unsafe files
- secure and user-friendly error handling
- logging policies that avoid exposing sensitive personal data

This issue ensures compliance with the user story requirement on data security and privacy.

### Acceptance Criteria

1. Candidate input is validated and sanitized before processing.
2. CV uploads accept only PDF/DOCX and reject unsupported types.
3. API error responses avoid leaking internal implementation details.
4. Logs do not include sensitive candidate personal data.
5. Security-related behavior is covered by automated tests.

## [enhanced]

### Security and Privacy Scope

Harden the candidate intake flow end-to-end with explicit controls for:

1. Input trust boundaries.
2. File upload safety.
3. Error disclosure policy.
4. PII-safe observability.
5. Access restrictions for recruiter actions.

### Required Controls

#### Input Validation and Sanitization

- Validate payload schema at API boundary before use case execution.
- Reject unknown/unexpected fields (deny-by-default payload policy).
- Trim and normalize text fields where applicable.
- Enforce strict validation for email and phone structure.
- Prevent injection vectors through sanitization and parameterized persistence.

#### File Upload Security

- Allow only `.pdf` and `.docx`.
- Validate MIME type and extension (both checks required).
- Enforce max file size limit (defined by platform settings).
- Reject double-extension or suspicious file names.
- Store only metadata and secure storage reference in database.

#### Error Handling and Disclosure

- Return user-safe errors (`400/409/500`) without stack traces.
- Use stable machine-readable error codes for frontend mapping.
- Ensure internal exception details stay in server logs only.

#### Logging and Privacy

- Do not log full candidate payloads.
- Mask or omit PII fields in logs (`email`, `phone`, `address`).
- Correlate logs using request/correlation id instead of PII identifiers.

#### Access Control

- Candidate intake endpoints require authenticated recruiter context.
- Unauthorized access attempts return `401/403` with safe messages.

### API and Operational Requirements

- Security controls apply at minimum to:
  - `POST /candidates`
  - `POST /candidates/{candidateId}/documents`
- Document allowed limits in configuration and operational docs.
- Add a short security checklist for future candidate-related endpoints.

### Definition of Complete (Ticket Level)

- Validation/sanitization middleware or equivalent boundary checks are active.
- Upload restrictions and file checks are enforced and tested.
- Error responses are standardized and safe.
- Log redaction policy is implemented for candidate data.
- Access control is verified for protected endpoints.

### Acceptance Criteria

1. Invalid or malformed candidate payloads are rejected before domain processing.
2. Upload endpoint accepts only PDF/DOCX and rejects unsupported/suspicious files.
3. All candidate intake errors return safe, consistent responses without internals.
4. Application logs avoid storing candidate PII in plaintext.
5. Protected endpoints require recruiter authorization and reject unauthorized requests.
6. Security controls are covered with automated tests and pass in CI.

### Test Plan

- **Negative validation tests**
  - missing required fields
  - invalid email format
  - unknown payload fields
- **Upload security tests**
  - invalid extension
  - invalid MIME
  - oversized file
  - suspicious filename
- **Authorization tests**
  - unauthenticated request -> `401`
  - unauthorized role -> `403`
- **Error policy tests**
  - `500` responses contain no stack/internal details
  - frontend-mappable error code is present
- **Logging tests**
  - verify masking/redaction behavior for PII keys

### Non-Functional Requirements

- Security by default at all candidate intake boundaries.
- Privacy-safe observability for debugging without exposing PII.
- Low overhead validation to keep endpoint latency acceptable.
- Maintainable rules as reusable middleware/components across endpoints.

