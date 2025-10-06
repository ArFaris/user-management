import { useState, useMemo, useEffect } from 'react';
import type { User, SortConfig, Group } from '../types';
import { GROUPS, generateUsers } from '../data/mockData';
import { api } from '../services/api';

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: 'firstName',
    order: 'asc',
  });

  useEffect(() => {
    loadUsers();
    loadGroups();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await api.getUsers();
      setUsers(data);
    } catch (error) {
      console.error('Failed to load users:', error);
      setUsers(generateUsers());
    }
  };

  const loadGroups = async () => {
    try {
      const data = await api.getGroups();
      setGroups(data);
    } catch (error) {
      console.error('Failed to load groups:', error);
      setGroups(GROUPS);
    }
  };

  const getGroupName = (groupId: number | null): string => {
    if (!groupId) return '—';
    const group = groups.find(g => g.id === groupId);
    return group ? group.name : '—';
  };

  const filteredAndSortedUsers = useMemo(() => {
    const lowerSearchTerm = searchTerm.toLowerCase();

    const filtered = lowerSearchTerm
      ? users.filter(
          user =>
            user.firstName.toLowerCase().includes(lowerSearchTerm) ||
            user.lastName.toLowerCase().includes(lowerSearchTerm) ||
            user.email.toLowerCase().includes(lowerSearchTerm)
        )
      : users;

    const collator = new Intl.Collator('ru');

    const sorted = [...filtered].sort((a, b) => {
      let aVal: string = '';
      let bVal: string = '';

      if (sortConfig.field === 'groupId') {
        aVal = getGroupName(a.groupId) || '—';
        bVal = getGroupName(b.groupId) || '—';
      } else {
        const field = sortConfig.field as Exclude<typeof sortConfig.field, 'groupId'>;
        aVal = a[field]?.toString() || '';
        bVal = b[field]?.toString() || '';
      }

      const comparison = collator.compare(aVal, bVal);
      return sortConfig.order === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }, [users, searchTerm, sortConfig, groups]);

  const handleSort = (field: SortConfig['field']) => {
    setSortConfig(prev => ({
      field,
      order: prev.field === field && prev.order === 'asc' ? 'desc' : 'asc',
    }));
  };

  const addUser = async (userData: Omit<User, 'id'>) => {
    try {
      const userToCreate = {
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        groupId: userData.groupId || null,
      };

      const newUser = await api.createUser(userToCreate);
      setUsers(prev => [...prev, newUser]);
    } catch (error) {
      console.error('Failed to add user:', error);
      const newUser: User = {
        ...userData,
        id: Math.max(0, ...users.map(u => u.id)) + 1,
      };
      setUsers(prev => [...prev, newUser]);
    }
  };

  const updateUser = async (updatedUser: User) => {
    try {
      const userToUpdate = {
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        email: updatedUser.email,
        groupId: updatedUser.groupId,
      };

      const user = await api.updateUser(updatedUser.id, userToUpdate);
      setUsers(prev => prev.map(u => (u.id === updatedUser.id ? user : u)));
    } catch (error) {
      console.error('Failed to update user:', error);
      setUsers(prev => prev.map(u => (u.id === updatedUser.id ? updatedUser : u)));
    }
  };

  const deleteUser = async (id: number) => {
    try {
      await api.deleteUser(id);
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch (error) {
      console.error('Failed to delete user:', error);
      setUsers(prev => prev.filter(u => u.id !== id));
    }
  };

  return {
    users,
    groups,
    searchTerm,
    setSearchTerm,
    sortConfig,
    handleSort,
    filteredAndSortedUsers,
    getGroupName,
    addUser,
    updateUser,
    deleteUser,
  };
};
