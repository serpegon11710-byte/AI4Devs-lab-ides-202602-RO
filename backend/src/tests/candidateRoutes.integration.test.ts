import request from 'supertest';
import { app } from '../index';
import { PrismaCandidateRepository } from '../infrastructure/repositories/prismaCandidateRepository';

describe('Candidate routes', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  it('should return 201 for valid candidate payload', async () => {
    jest.spyOn(PrismaCandidateRepository.prototype, 'findByEmail').mockResolvedValue(null);
    jest.spyOn(PrismaCandidateRepository.prototype, 'create').mockResolvedValue({
      id: 1,
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@example.com',
      phone: '123456',
      address: null,
      education: null,
      workExperience: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const response = await request(app).post('/candidates').send({
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@example.com',
      phone: '123 456',
      address: '',
      education: '',
      workExperience: '',
    });

    expect(response.statusCode).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.email).toBe('ada@example.com');
  });

  it('should return 400 for invalid payload', async () => {
    const response = await request(app).post('/candidates').send({
      firstName: '',
      lastName: '',
      email: 'invalid',
      phone: '',
    });

    expect(response.statusCode).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('should return 409 for duplicate email', async () => {
    jest.spyOn(PrismaCandidateRepository.prototype, 'findByEmail').mockResolvedValue({
      id: 1,
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@example.com',
      phone: '123456',
      address: null,
      education: null,
      workExperience: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const response = await request(app).post('/candidates').send({
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@example.com',
      phone: '123456',
    });

    expect(response.statusCode).toBe(409);
    expect(response.body.error.code).toBe('CANDIDATE_EMAIL_CONFLICT');
  });
});
