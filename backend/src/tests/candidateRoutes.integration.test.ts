import request from 'supertest';
import { app } from '../index';
import { MAX_CV_FILE_BYTES, maxCvFileLabel } from '../config/uploadLimits';
import { PrismaCandidateRepository } from '../infrastructure/repositories/prismaCandidateRepository';

describe('Candidate routes', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  it('should expose upload limits from single backend source', async () => {
    const response = await request(app).get('/config/upload');

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.maxCvFileBytes).toBe(MAX_CV_FILE_BYTES);
    expect(response.body.data.maxCvFileLabel).toBe(maxCvFileLabel());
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

  it('should return 201 when attaching a CV file', async () => {
    jest.spyOn(PrismaCandidateRepository.prototype, 'findById').mockResolvedValue({
      id: 10,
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
    jest.spyOn(PrismaCandidateRepository.prototype, 'attachDocument').mockResolvedValue({
      id: 5,
      candidateId: 10,
      fileName: 'cv.pdf',
      mimeType: 'application/pdf',
      storageKey: 'uploads/candidates/10/mock.pdf',
      createdAt: new Date(),
    });

    const pdfContent = Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF');

    const response = await request(app)
      .post('/candidates/10/documents')
      .attach('file', pdfContent, 'cv.pdf');

    expect(response.statusCode).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.candidateId).toBe(10);
  });

  it('should return 400 when document upload has no file', async () => {
    const response = await request(app).post('/candidates/10/documents').send({});

    expect(response.statusCode).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });
});
