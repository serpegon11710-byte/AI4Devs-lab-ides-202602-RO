export interface Candidate {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string | null;
  education: string | null;
  workExperience: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCandidateData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string | null;
  education: string | null;
  workExperience: string | null;
}
