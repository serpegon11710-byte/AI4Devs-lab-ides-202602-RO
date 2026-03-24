import { CandidateNotFoundError } from '../../domain/errors/domainErrors';
import { CandidateDocument } from '../../domain/models/candidateDocument';
import { CandidateRepository } from '../../domain/repositories/candidateRepository';
import { AttachCandidateDocumentInput } from '../validators/candidateValidator';

export class AttachCandidateDocumentUseCase {
  constructor(private readonly candidateRepository: CandidateRepository) {}

  async execute(candidateId: number, input: AttachCandidateDocumentInput): Promise<CandidateDocument> {
    const candidate = await this.candidateRepository.findById(candidateId);
    if (!candidate) {
      throw new CandidateNotFoundError();
    }

    return this.candidateRepository.attachDocument(candidateId, input);
  }
}
