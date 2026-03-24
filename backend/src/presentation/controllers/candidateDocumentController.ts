import { NextFunction, Request, Response } from 'express';
import { AttachCandidateDocumentUseCase } from '../../application/services/attachCandidateDocumentUseCase';
import { validateAttachCandidateDocumentInput } from '../../application/validators/candidateValidator';
import { PrismaCandidateRepository } from '../../infrastructure/repositories/prismaCandidateRepository';

const candidateRepository = new PrismaCandidateRepository();
const attachCandidateDocumentUseCase = new AttachCandidateDocumentUseCase(candidateRepository);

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

    const input = validateAttachCandidateDocumentInput(req.body);
    const document = await attachCandidateDocumentUseCase.execute(candidateId, input);

    res.status(201).json({
      success: true,
      data: document,
      message: 'Candidate document linked successfully',
    });
  } catch (error) {
    next(error);
  }
}
