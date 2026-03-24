import { ValidationError } from '../../domain/errors/domainErrors';
import { validateCreateCandidateInput } from './candidateValidator';

describe('validateCreateCandidateInput', () => {
  it('should validate and normalize candidate input', () => {
    const result = validateCreateCandidateInput({
      firstName: '  Ada ',
      lastName: ' Lovelace ',
      email: ' ADA@EXAMPLE.COM ',
      phone: ' 123 456 ',
      address: '   ',
      education: 'Math',
      workExperience: '',
    });

    expect(result).toEqual({
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@example.com',
      phone: '123456',
      address: null,
      education: 'Math',
      workExperience: null,
    });
  });

  it('should throw validation error for invalid payload', () => {
    expect(() =>
      validateCreateCandidateInput({
        firstName: '',
        lastName: '',
        email: 'invalid',
        phone: '',
      }),
    ).toThrow(ValidationError);
  });
});
