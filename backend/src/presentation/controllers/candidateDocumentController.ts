import fs from 'fs/promises';
import path from 'path';
import { NextFunction, Request, Response } from 'express';
import { AttachCandidateDocumentUseCase } from '../../application/services/attachCandidateDocumentUseCase';
import { CandidateService } from '../../application/services/candidateService';
import { CreateCandidateUseCase } from '../../application/services/createCandidateUseCase';
import { logger } from '../../infrastructure/logger';
import { PrismaCandidateRepository } from '../../infrastructure/repositories/prismaCandidateRepository';

const candidateRepository = new PrismaCandidateRepository();
const candidateService = new CandidateService(
  new CreateCandidateUseCase(candidateRepository),
  new AttachCandidateDocumentUseCase(candidateRepository),
);

const ALLOWED_CV_MIME = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

function resolvedMimeType(mimetype: string, originalName: string): string {
  if (ALLOWED_CV_MIME.has(mimetype)) {
    return mimetype;
  }
  const lower = originalName.toLowerCase();
  if (lower.endsWith('.pdf')) {
    return 'application/pdf';
  }
  if (lower.endsWith('.docx')) {
    return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  }
  return mimetype;
}

export async function attachCandidateDocument(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const candidateId = Number(req.params.candidateId);
    if (!Number.isInteger(candidateId) || candidateId <= 0) {
      logger.warn('attachCandidateDocument: invalid candidate id param', { candidateId: req.params.candidateId });
      res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          details: [{ field: 'candidateId', message: 'Candidate ID must be a positive integer' }],
        },
      });
      return;
    }

    const file = req.file;
    if (!file) {
      logger.warn('attachCandidateDocument: missing file', { candidateId });
      res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          details: [{ field: 'file', message: 'CV file is required' }],
        },
      });
      return;
    }

    const mimeType = resolvedMimeType(file.mimetype, file.originalname);
    if (!ALLOWED_CV_MIME.has(mimeType)) {
      logger.warn('attachCandidateDocument: rejected mime type', {
        candidateId,
        mimeType: file.mimetype,
        resolvedMimeType: mimeType,
      });
      await fs.unlink(file.path).catch(() => undefined);
      res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          details: [
            {
              field: 'file',
              message: 'Only PDF and DOCX files are allowed',
            },
          ],
        },
      });
      return;
    }

    const storageKey = path.relative(process.cwd(), file.path).split(path.sep).join('/');

    const document = await candidateService.attachDocument(candidateId, {
      fileName: file.originalname,
      mimeType,
      storageKey,
    });

    logger.info('attachCandidateDocument: document stored', {
      candidateId,
      documentId: document.id,
      storageKey,
    });

    res.status(201).json({
      success: true,
      data: document,
      message: 'Candidate document linked successfully',
    });
  } catch (error) {
    next(error);
  }
}
