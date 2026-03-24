import { NextFunction, Request, Response } from 'express';
import { AttachCandidateDocumentUseCase } from '../../application/services/attachCandidateDocumentUseCase';
import { CandidateService } from '../../application/services/candidateService';
import { CreateCandidateUseCase } from '../../application/services/createCandidateUseCase';
import { PrismaCandidateRepository } from '../../infrastructure/repositories/prismaCandidateRepository';

const candidateRepository = new PrismaCandidateRepository();
const candidateService = new CandidateService(
  new CreateCandidateUseCase(candidateRepository),
  new AttachCandidateDocumentUseCase(candidateRepository),
);

export async function attachCandidateDocument(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const candidateId = Number(req.params.candidateId);
    if (!Number.isInteger(candidateId) || candidateId <= 0) {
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

    const document = await candidateService.attachDocument(candidateId, req.body);

    res.status(201).json({
      success: true,
      data: document,
      message: 'Candidate document linked successfully',
    });
  } catch (error) {
    next(error);
  }
}
