import { Prisma } from '@prisma/client';
import { CandidateNotFoundError, DuplicateCandidateEmailError } from '../../domain/errors/domainErrors';
import { Candidate, CreateCandidateData } from '../../domain/models/candidate';
import { CandidateDocument, CreateCandidateDocumentData } from '../../domain/models/candidateDocument';
import { CandidateRepository } from '../../domain/repositories/candidateRepository';
import prisma from '../prismaClient';

export class PrismaCandidateRepository implements CandidateRepository {
  async findByEmail(email: string): Promise<Candidate | null> {
    return (prisma as any).candidate.findUnique({ where: { email } });
  }

  async findById(id: number): Promise<Candidate | null> {
    return (prisma as any).candidate.findUnique({ where: { id } });
  }

  async create(data: CreateCandidateData): Promise<Candidate> {
    try {
      return await (prisma as any).candidate.create({ data });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new DuplicateCandidateEmailError();
      }
      throw error;
    }
  }

  async attachDocument(candidateId: number, data: CreateCandidateDocumentData): Promise<CandidateDocument> {
    try {
      return await (prisma as any).candidateDocument.create({
        data: {
          candidateId,
          fileName: data.fileName,
          mimeType: data.mimeType,
          storageKey: data.storageKey,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new CandidateNotFoundError();
      }
      throw error;
    }
  }
}
