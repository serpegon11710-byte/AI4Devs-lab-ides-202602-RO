import { Request, Response } from 'express';
import { MAX_CV_FILE_BYTES, maxCvFileLabel } from '../../config/uploadLimits';

export function getUploadConfig(_req: Request, res: Response): void {
  res.json({
    success: true,
    data: {
      maxCvFileBytes: MAX_CV_FILE_BYTES,
      maxCvFileLabel: maxCvFileLabel(),
    },
  });
}
