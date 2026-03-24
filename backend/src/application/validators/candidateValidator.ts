import { ValidationError } from '../../domain/errors/domainErrors';

export interface CreateCandidateInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string | null;
  education: string | null;
  workExperience: string | null;
}

export interface AttachCandidateDocumentInput {
  fileName: string;
  mimeType: string;
  storageKey: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function toNullableString(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null;
  }
  const normalized = value.trim();
  return normalized.length > 0 ? normalized : null;
}

export function validateCreateCandidateInput(input: unknown): CreateCandidateInput {
  const payload = (input ?? {}) as Record<string, unknown>;
  const errors: Array<{ field: string; message: string }> = [];

  const firstName = typeof payload.firstName === 'string' ? payload.firstName.trim() : '';
  const lastName = typeof payload.lastName === 'string' ? payload.lastName.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const rawPhone = typeof payload.phone === 'string' ? payload.phone : '';
  const phone = rawPhone.replace(/\s+/g, '');

  if (!firstName) {
    errors.push({ field: 'firstName', message: 'First name is required' });
  }
  if (!lastName) {
    errors.push({ field: 'lastName', message: 'Last name is required' });
  }
  if (!email) {
    errors.push({ field: 'email', message: 'Email is required' });
  } else if (!EMAIL_REGEX.test(email)) {
    errors.push({ field: 'email', message: 'Email format is invalid' });
  }
  if (!phone) {
    errors.push({ field: 'phone', message: 'Phone is required' });
  }

  if (errors.length > 0) {
    throw new ValidationError('Validation failed', errors);
  }

  return {
    firstName,
    lastName,
    email,
    phone,
    address: toNullableString(payload.address),
    education: toNullableString(payload.education),
    workExperience: toNullableString(payload.workExperience),
  };
}

export function validateAttachCandidateDocumentInput(input: unknown): AttachCandidateDocumentInput {
  const payload = (input ?? {}) as Record<string, unknown>;
  const errors: Array<{ field: string; message: string }> = [];

  const fileName = typeof payload.fileName === 'string' ? payload.fileName.trim() : '';
  const mimeType = typeof payload.mimeType === 'string' ? payload.mimeType.trim() : '';
  const storageKey = typeof payload.storageKey === 'string' ? payload.storageKey.trim() : '';

  if (!fileName) {
    errors.push({ field: 'fileName', message: 'File name is required' });
  }
  if (!mimeType) {
    errors.push({ field: 'mimeType', message: 'MIME type is required' });
  }
  if (!storageKey) {
    errors.push({ field: 'storageKey', message: 'Storage key is required' });
  }

  if (errors.length > 0) {
    throw new ValidationError('Validation failed', errors);
  }

  return { fileName, mimeType, storageKey };
}
