import { NextFunction, Request, Response } from 'express';
import multer from 'multer';
import {
  CandidateNotFoundError,
  DuplicateCandidateEmailError,
  ValidationError,
} from '../domain/errors/domainErrors';
import { maxCvFileLabel } from '../config/uploadLimits';
import { logger } from '../infrastructure/logger';

export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction): void {
  const requestContext = {
    method: req.method,
    path: req.path,
  };

  if (err instanceof multer.MulterError) {
    logger.warn('errorHandler: multipart upload error', {
      ...requestContext,
      code: err.code,
      message: err.message,
    });
    if (err.code === 'LIMIT_FILE_SIZE') {
      const label = maxCvFileLabel();
      res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          details: [
            {
              field: 'file',
              message: `File exceeds maximum allowed size (${label}).`,
            },
          ],
        },
      });
      return;
    }
    res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: [{ field: 'file', message: 'File upload could not be processed' }],
      },
    });
    return;
  }

  if (err instanceof ValidationError) {
    logger.warn('errorHandler: validation error', {
      ...requestContext,
      code: 'VALIDATION_ERROR',
      fields: err.details.map((d) => d.field),
    });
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
    logger.warn('errorHandler: duplicate candidate email', {
      ...requestContext,
      code: 'CANDIDATE_EMAIL_CONFLICT',
    });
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
    logger.warn('errorHandler: candidate not found', {
      ...requestContext,
      code: 'NOT_FOUND',
    });
    res.status(404).json({
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: err.message,
      },
    });
    return;
  }

  logger.error('errorHandler: unhandled error', {
    ...requestContext,
    code: 'INTERNAL_ERROR',
    errorName: err instanceof Error ? err.name : 'UnknownError',
    message: err instanceof Error ? err.message : String(err),
    stack: err instanceof Error ? err.stack : undefined,
  });

  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred',
    },
  });
}
