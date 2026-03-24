import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { MAX_CV_FILE_BYTES } from '../../config/uploadLimits';

const uploadsRoot = path.join(process.cwd(), 'uploads', 'candidates');

const storage = multer.diskStorage({
  destination: (req, _file, cb) => {
    const id = req.params.candidateId ?? 'unknown';
    const dir = path.join(uploadsRoot, String(id));
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (_req, file, cb) => {
    const safe = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${Date.now()}-${safe}`);
  },
});

export const candidateCvUpload = multer({
  storage,
  limits: { fileSize: MAX_CV_FILE_BYTES },
}).single('file');
