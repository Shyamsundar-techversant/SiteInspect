export type Inspection = {
  id: string;
  userId: number;
  site: string;
  safe: boolean | null;
  photos: string[];
  status: 'draft' | 'submitted';
  createdAt: string;
  updatedAt: string;
  submittedAt?: string;
};

export type User = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
  accessToken: string;
};
