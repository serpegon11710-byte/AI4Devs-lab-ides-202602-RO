import axios, { AxiosError } from 'axios';
import {
  CandidateApiError,
  CandidateCreateInput,
  CandidateCreateRequest,
  CandidateCreateResponse,
  CandidateCreateResult,
  CandidateValidationErrors,
} from '../types/candidate';

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL?.trim() || 'http://localhost:3010';

type ApiValidationErrorPayload = {
  message?: string;
  errors?: Record<string, string>;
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

  const axiosError = error as AxiosError<ApiValidationErrorPayload>;
  if (!axiosError.response) {
    return {
      type: 'network',
      message: 'Network error. Please check your connection and try again.',
    };
  }

  if (axiosError.response.status >= 400 && axiosError.response.status < 500) {
    return {
      type: 'validation',
      message:
        axiosError.response.data?.message ||
        'Please review the highlighted fields and try again.',
      fieldErrors: normalizeFieldErrors(axiosError.response.data?.errors),
    };
  }

  return {
    type: 'server',
    message: 'Server error. Please try again in a moment.',
  };
};

export const createCandidate = async (
  payload: CandidateCreateRequest
): Promise<CandidateCreateResponse> => {
  const response = await candidateApi.post<CandidateCreateResponse>(
    '/candidates',
    payload
  );
  return response.data;
};

export const uploadCandidateDocument = async (
  candidateId: string,
  file: File
): Promise<void> => {
  const formData = new FormData();
  formData.append('file', file);
  await candidateApi.post(`/candidates/${candidateId}/documents`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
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
