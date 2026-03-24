import { Candidate, CreateCandidateData } from '../models/candidate';
import { CandidateDocument, CreateCandidateDocumentData } from '../models/candidateDocument';

export interface CandidateRepository {
  findByEmail(email: string): Promise<Candidate | null>;
  findById(id: number): Promise<Candidate | null>;
  create(data: CreateCandidateData): Promise<Candidate>;
  attachDocument(candidateId: number, data: CreateCandidateDocumentData): Promise<CandidateDocument>;
}
