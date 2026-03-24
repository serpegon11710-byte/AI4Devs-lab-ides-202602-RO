import { NextFunction, Request, Response } from 'express';
import { CreateCandidateUseCase } from '../../application/services/createCandidateUseCase';
import { validateCreateCandidateInput } from '../../application/validators/candidateValidator';
import { PrismaCandidateRepository } from '../../infrastructure/repositories/prismaCandidateRepository';

const candidateRepository = new PrismaCandidateRepository();
const createCandidateUseCase = new CreateCandidateUseCase(candidateRepository);

export async function createCandidate(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const input = validateCreateCandidateInput(req.body);
    const candidate = await createCandidateUseCase.execute(input);

    res.status(201).json({
      success: true,
      data: candidate,
      message: 'Candidate created successfully',
    });
  } catch (error) {
    next(error);
  }
}
