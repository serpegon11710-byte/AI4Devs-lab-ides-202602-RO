import { Router } from 'express';
import { createCandidate } from '../presentation/controllers/candidateController';
import { attachCandidateDocument } from '../presentation/controllers/candidateDocumentController';
import { getUploadConfig } from '../presentation/controllers/publicConfigController';
import { candidateCvUpload } from '../presentation/middleware/candidateCvUpload';

const candidateRoutes = Router();

candidateRoutes.get('/config/upload', getUploadConfig);
candidateRoutes.post('/candidates', createCandidate);
candidateRoutes.post(
  '/candidates/:candidateId/documents',
  candidateCvUpload,
  attachCandidateDocument,
);

export default candidateRoutes;
