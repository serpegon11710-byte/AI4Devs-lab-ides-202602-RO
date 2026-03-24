import { NextFunction, Request, Response } from 'express';
import {
  CandidateNotFoundError,
  DuplicateCandidateEmailError,
  ValidationError,
} from '../domain/errors/domainErrors';

export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction): void {
  if (err instanceof ValidationError) {
    res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: err.message,
        details: err.details,
      },
    });
    return;
  }

  if (err instanceof DuplicateCandidateEmailError) {
    res.status(409).json({
      success: false,
      error: {
        code: 'CANDIDATE_EMAIL_CONFLICT',
        message: err.message,
      },
    });
    return;
  }

  if (err instanceof CandidateNotFoundError) {
    res.status(404).json({
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: err.message,
      },
    });
    return;
  }

  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred',
    },
  });
}
