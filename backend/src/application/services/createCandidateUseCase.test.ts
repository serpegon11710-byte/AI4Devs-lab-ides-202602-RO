import { DuplicateCandidateEmailError } from '../../domain/errors/domainErrors';
import { CandidateRepository } from '../../domain/repositories/candidateRepository';
import { CreateCandidateUseCase } from './createCandidateUseCase';

describe('CreateCandidateUseCase', () => {
  const repository: CandidateRepository = {
    findByEmail: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    attachDocument: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create candidate when email is not used', async () => {
    (repository.findByEmail as jest.Mock).mockResolvedValue(null);
    (repository.create as jest.Mock).mockResolvedValue({
      id: 1,
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@example.com',
      phone: '123',
      address: null,
      education: null,
      workExperience: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const useCase = new CreateCandidateUseCase(repository);
    const result = await useCase.execute({
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@example.com',
      phone: '123',
      address: null,
      education: null,
      workExperience: null,
    });

    expect(result.email).toBe('ada@example.com');
    expect(repository.create).toHaveBeenCalledTimes(1);
  });

  it('should throw conflict when email is already used', async () => {
    (repository.findByEmail as jest.Mock).mockResolvedValue({
      id: 1,
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@example.com',
      phone: '123',
      address: null,
      education: null,
      workExperience: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const useCase = new CreateCandidateUseCase(repository);

    await expect(
      useCase.execute({
        firstName: 'Ada',
        lastName: 'Lovelace',
        email: 'ada@example.com',
        phone: '123',
        address: null,
        education: null,
        workExperience: null,
      }),
    ).rejects.toThrow(DuplicateCandidateEmailError);
  });
});
