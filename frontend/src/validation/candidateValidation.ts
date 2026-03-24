import { z } from 'zod';
import {
  CandidateCreateInput,
  CandidateUploadLimits,
  CandidateValidationErrors,
} from '../types/candidate';

const ACCEPTED_EXTENSIONS = ['pdf', 'docx'];

const optionalText = (max: number) =>
  z
    .string()
    .max(max, `Maximum length is ${max} characters.`);

export type CandidateValidationOptions = Partial<
  Pick<CandidateUploadLimits, 'maxCvFileBytes' | 'maxCvFileLabel'>
>;

const buildCandidateCreateSchema = (options: CandidateValidationOptions) =>
  z.object({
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
      .superRefine((file, ctx) => {
        if (!file) {
          return;
        }
        const extension = file.name.split('.').pop()?.toLowerCase();
        if (!extension || !ACCEPTED_EXTENSIONS.includes(extension)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'CV file must be PDF or DOCX.',
            path: ['cvFile'],
          });
          return;
        }
        const maxBytes = options.maxCvFileBytes;
        if (
          maxBytes != null &&
          Number.isFinite(maxBytes) &&
          file.size > maxBytes
        ) {
          const label =
            options.maxCvFileLabel != null && options.maxCvFileLabel !== ''
              ? options.maxCvFileLabel
              : 'the configured maximum';
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `File must not exceed ${label}.`,
            path: ['cvFile'],
          });
        }
      }),
  });

export const validateCandidateInput = (
  input: CandidateCreateInput,
  options: CandidateValidationOptions = {}
): CandidateValidationErrors => {
  const schema = buildCandidateCreateSchema(options);
  const parseResult = schema.safeParse(input);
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
