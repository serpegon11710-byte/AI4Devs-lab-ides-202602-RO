export type CandidateUploadLimits = {
  maxCvFileBytes: number;
  maxCvFileLabel: string;
};

export type CandidateCreateInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: string;
  workExperience: string;
  cvFile: File | null;
};

export type CandidateCreateRequest = Omit<CandidateCreateInput, 'cvFile'>;

export type CandidateCreateResponse = {
  id: string;
};

export type CandidateValidationErrors = Partial<
  Record<keyof CandidateCreateInput, string>
>;

export type ApiErrorType = 'validation' | 'server' | 'network' | 'upload';

export type CandidateApiError = {
  type: ApiErrorType;
  message: string;
  fieldErrors?: CandidateValidationErrors;
};

export type CandidateCreateResult =
  | { ok: true; candidateId: string }
  | { ok: false; error: CandidateApiError };

export const EMPTY_CANDIDATE_FORM: CandidateCreateInput = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  education: '',
  workExperience: '',
  cvFile: null,
};
