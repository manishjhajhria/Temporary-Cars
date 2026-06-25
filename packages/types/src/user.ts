export type UserRole = 'customer' | 'owner' | 'local_admin' | 'super_admin';

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string | null;
  role: UserRole;
  avatarUrl: string | null;
  city: string | null;
  state: string | null;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}
