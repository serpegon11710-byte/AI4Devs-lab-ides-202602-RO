export interface CandidateDocument {
  id: number;
  candidateId: number;
  fileName: string;
  mimeType: string;
  storageKey: string;
  createdAt: Date;
}

export interface CreateCandidateDocumentData {
  fileName: string;
  mimeType: string;
  storageKey: string;
}
