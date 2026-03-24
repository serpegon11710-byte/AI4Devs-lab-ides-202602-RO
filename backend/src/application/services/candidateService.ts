import { AttachCandidateDocumentUseCase } from './attachCandidateDocumentUseCase';
import { CreateCandidateUseCase } from './createCandidateUseCase';
import {
  validateAttachCandidateDocumentInput,
  validateCreateCandidateInput,
} from '../validators/candidateValidator';
import { Candidate } from '../../domain/models/candidate';
import { CandidateDocument } from '../../domain/models/candidateDocument';
import { logger } from '../../infrastructure/logger';

export class CandidateService {
  constructor(
    private readonly createCandidateUseCase: CreateCandidateUseCase,
    private readonly attachCandidateDocumentUseCase: AttachCandidateDocumentUseCase,
  ) {}

  async createFromIntake(body: unknown): Promise<Candidate> {
    logger.info('candidateService.createFromIntake: request received');

    const input = validateCreateCandidateInput(body);
    logger.info('candidateService.createFromIntake: input validated');

    const candidate = await this.createCandidateUseCase.execute(input);
    logger.info('candidateService.createFromIntake: candidate persisted', {
      candidateId: candidate.id,
    });
    return candidate;
  }

  async attachDocument(candidateId: number, body: unknown): Promise<CandidateDocument> {
    logger.info('candidateService.attachDocument: request received', { candidateId });

    const input = validateAttachCandidateDocumentInput(body);
    logger.info('candidateService.attachDocument: metadata validated', { candidateId });

    const document = await this.attachCandidateDocumentUseCase.execute(candidateId, input);
    logger.info('candidateService.attachDocument: document linked', {
      candidateId,
      documentId: document.id,
    });
    return document;
  }
}
