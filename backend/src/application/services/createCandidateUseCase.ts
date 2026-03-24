import { DuplicateCandidateEmailError } from '../../domain/errors/domainErrors';
import { Candidate } from '../../domain/models/candidate';
import { CandidateRepository } from '../../domain/repositories/candidateRepository';
import { CreateCandidateInput } from '../validators/candidateValidator';

export class CreateCandidateUseCase {
  constructor(private readonly candidateRepository: CandidateRepository) {}

  async execute(input: CreateCandidateInput): Promise<Candidate> {
    const existingCandidate = await this.candidateRepository.findByEmail(input.email);
    if (existingCandidate) {
      throw new DuplicateCandidateEmailError();
    }

    return this.candidateRepository.create({
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      phone: input.phone,
      address: input.address,
      education: input.education,
      workExperience: input.workExperience,
    });
  }
}
