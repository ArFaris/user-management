const API_BASE = 'http://localhost:3001/api';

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
  createdAt: string;
  updatedAt: string;
}

export interface Group {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export const api = {
  getUsers: (): Promise<User[]> => fetch(`${API_BASE}/users`).then(res => res.json()),

  getUser: (id: number): Promise<User> => fetch(`${API_BASE}/users/${id}`).then(res => res.json()),

  createUser: async (user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> => {
    const response = await fetch(`${API_BASE}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to create user');
    }

    return response.json();
  },

  updateUser: async (id: number, user: Partial<User>): Promise<User> => {
    const response = await fetch(`${API_BASE}/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to update user');
    }

    return response.json();
  },

  deleteUser: (id: number): Promise<void> =>
    fetch(`${API_BASE}/users/${id}`, { method: 'DELETE' }).then(() => {}),

  getGroups: (): Promise<Group[]> => fetch(`${API_BASE}/groups`).then(res => res.json()),
};
