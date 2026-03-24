import { Router } from 'express';
import { createCandidate } from '../presentation/controllers/candidateController';
import { attachCandidateDocument } from '../presentation/controllers/candidateDocumentController';

const candidateRoutes = Router();

candidateRoutes.post('/candidates', createCandidate);
candidateRoutes.post('/candidates/:candidateId/documents', attachCandidateDocument);

export default candidateRoutes;
