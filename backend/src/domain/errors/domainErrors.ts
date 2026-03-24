export class ValidationError extends Error {
  public readonly details: Array<{ field: string; message: string }>;

  constructor(message: string, details: Array<{ field: string; message: string }>) {
    super(message);
    Object.setPrototypeOf(this, ValidationError.prototype);
    this.name = 'ValidationError';
    this.details = details;
  }
}

export class DuplicateCandidateEmailError extends Error {
  constructor(message = 'Candidate email already exists') {
    super(message);
    Object.setPrototypeOf(this, DuplicateCandidateEmailError.prototype);
    this.name = 'DuplicateCandidateEmailError';
  }
}

export class CandidateNotFoundError extends Error {
  constructor(message = 'Candidate not found') {
    super(message);
    Object.setPrototypeOf(this, CandidateNotFoundError.prototype);
    this.name = 'CandidateNotFoundError';
  }
}
