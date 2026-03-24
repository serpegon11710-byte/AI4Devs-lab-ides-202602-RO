import { z } from 'zod';
import {
  CandidateCreateInput,
  CandidateValidationErrors,
} from '../types/candidate';

const ACCEPTED_EXTENSIONS = ['pdf', 'docx'];

const optionalText = (max: number) =>
  z
    .string()
    .max(max, `Maximum length is ${max} characters.`);

export const candidateCreateSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, 'First name is required.')
    .max(100, 'Maximum length is 100 characters.'),
  lastName: z
    .string()
    .trim()
    .min(1, 'Last name is required.')
    .max(100, 'Maximum length is 100 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required.')
    .max(254, 'Maximum length is 254 characters.')
    .email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Phone is required.')
    .max(30, 'Maximum length is 30 characters.'),
  address: optionalText(500),
  education: optionalText(2000),
  workExperience: optionalText(4000),
  cvFile: z
    .instanceof(File)
    .nullable()
    .refine((file) => {
      if (!file) return true;
      const extension = file.name.split('.').pop()?.toLowerCase();
      return Boolean(extension && ACCEPTED_EXTENSIONS.includes(extension));
    }, 'CV file must be PDF or DOCX.'),
});

export const validateCandidateInput = (
  input: CandidateCreateInput
): CandidateValidationErrors => {
  const parseResult = candidateCreateSchema.safeParse(input);
  if (parseResult.success) {
    return {};
  }

  return parseResult.error.issues.reduce<CandidateValidationErrors>(
    (acc, issue) => {
      const field = issue.path[0] as keyof CandidateCreateInput | undefined;
      if (field && !acc[field]) {
        acc[field] = issue.message;
      }
      return acc;
    },
    {}
  );
};

export const hasValidationErrors = (
  errors: CandidateValidationErrors
): boolean => Object.keys(errors).length > 0;
