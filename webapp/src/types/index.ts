export interface Group {
  id: number;
  name: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  groupId: number | null;
  group?: {
    id: number;
    name: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

export type ViewType = 'list' | 'detail' | 'edit' | 'add';

export interface SortConfig {
  field: keyof User | 'groupId';
  order: 'asc' | 'desc';
}
