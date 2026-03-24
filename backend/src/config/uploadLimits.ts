const BYTES_PER_MB = 1024 * 1024;

const DEFAULT_MAX_CV_BYTES = 10 * BYTES_PER_MB;

function parseMaxCvBytesFromEnv(): number {
  const raw = process.env.MAX_CV_FILE_BYTES?.trim();
  if (!raw) {
    return DEFAULT_MAX_CV_BYTES;
  }
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return DEFAULT_MAX_CV_BYTES;
  }
  return parsed;
}

export const MAX_CV_FILE_BYTES = parseMaxCvBytesFromEnv();

/**
 * Human-readable size label aligned with API responses (single source for UI copy).
 */
export function maxCvFileLabel(bytes: number = MAX_CV_FILE_BYTES): string {
  const mb = bytes / BYTES_PER_MB;
  if (Number.isInteger(mb)) {
    return `${mb} MB`;
  }
  return `${mb.toFixed(1)} MB`;
}
