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

export async function createCandidate(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const candidate = await candidateService.createFromIntake(req.body);

    res.status(201).json({
      success: true,
      data: candidate,
      message: 'Candidate created successfully',
    });
  } catch (error) {
    next(error);
  }
}
