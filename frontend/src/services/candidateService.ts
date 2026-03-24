import axios, { AxiosError } from 'axios';
import {
  CandidateApiError,
  CandidateCreateInput,
  CandidateCreateRequest,
  CandidateCreateResponse,
  CandidateCreateResult,
  CandidateUploadLimits,
  CandidateValidationErrors,
} from '../types/candidate';

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL?.trim() || 'http://localhost:3010';

type CandidateCreateApiResponse = {
  success: true;
  data: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string | null;
    education: string | null;
    workExperience: string | null;
    createdAt: string;
    updatedAt: string;
  };
  message: string;
};

type ApiValidationDetail = { field: string; message: string };

type ApiErrorPayload = {
  success?: false;
  error?: {
    message?: string;
    details?: ApiValidationDetail[];
  };
  message?: string;
  errors?: Record<string, string>;
};

const detailsToFieldErrors = (
  details?: ApiValidationDetail[]
): CandidateValidationErrors => {
  if (!details?.length) return {};
  const allowed: (keyof CandidateValidationErrors)[] = [
    'firstName',
    'lastName',
    'email',
    'phone',
    'address',
    'education',
    'workExperience',
    'cvFile',
  ];
  const out: CandidateValidationErrors = {};
  for (const d of details) {
    if (allowed.includes(d.field as keyof CandidateValidationErrors)) {
      out[d.field as keyof CandidateValidationErrors] = d.message;
    }
  }
  return out;
};

const candidateApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

const normalizeFieldErrors = (
  errors?: Record<string, string>
): CandidateValidationErrors => {
  if (!errors) return {};
  return {
    firstName: errors.firstName,
    lastName: errors.lastName,
    email: errors.email,
    phone: errors.phone,
    address: errors.address,
    education: errors.education,
    workExperience: errors.workExperience,
    cvFile: errors.cvFile,
  };
};

const normalizeApiError = (error: unknown): CandidateApiError => {
  if (!axios.isAxiosError(error)) {
    return {
      type: 'server',
      message: 'Something went wrong. Please try again.',
    };
  }

  const axiosError = error as AxiosError<ApiErrorPayload>;
  if (!axiosError.response) {
    return {
      type: 'network',
      message: 'Network error. Please check your connection and try again.',
    };
  }

  const payload = axiosError.response.data;
  const nested = payload?.error;

  if (axiosError.response.status >= 400 && axiosError.response.status < 500) {
    const fieldErrors = nested?.details?.length
      ? detailsToFieldErrors(nested.details)
      : normalizeFieldErrors(payload?.errors);
    return {
      type: 'validation',
      message:
        nested?.message ||
        payload?.message ||
        'Please review the highlighted fields and try again.',
      fieldErrors,
    };
  }

  return {
    type: 'server',
    message: 'Server error. Please try again in a moment.',
  };
};

type UploadConfigApiResponse = {
  success: true;
  data: CandidateUploadLimits;
};

export const fetchUploadLimits = async (): Promise<CandidateUploadLimits> => {
  const response = await candidateApi.get<UploadConfigApiResponse>('/config/upload');
  return response.data.data;
};

export const createCandidate = async (
  payload: CandidateCreateRequest
): Promise<CandidateCreateResponse> => {
  const response = await candidateApi.post<CandidateCreateApiResponse>(
    '/candidates',
    payload
  );
  return { id: String(response.data.data.id) };
};

export const uploadCandidateDocument = async (
  candidateId: string,
  file: File
): Promise<void> => {
  const formData = new FormData();
  formData.append('file', file);
  await candidateApi.post(`/candidates/${candidateId}/documents`, formData);
};

export const createCandidateWithOptionalCv = async (
  input: CandidateCreateInput
): Promise<CandidateCreateResult> => {
  const payload: CandidateCreateRequest = {
    firstName: input.firstName,
    lastName: input.lastName,
    email: input.email,
    phone: input.phone,
    address: input.address,
    education: input.education,
    workExperience: input.workExperience,
  };

  try {
    const created = await createCandidate(payload);
    if (input.cvFile) {
      try {
        await uploadCandidateDocument(created.id, input.cvFile);
      } catch {
        return {
          ok: false,
          error: {
            type: 'upload',
            message: 'CV upload failed. Please verify file and retry.',
          },
        };
      }
    }

    return { ok: true, candidateId: created.id };
  } catch (error) {
    return { ok: false, error: normalizeApiError(error) };
  }
};
