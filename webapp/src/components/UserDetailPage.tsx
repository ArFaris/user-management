import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { User } from '../types';
import { UserForm } from './UserForm';
import { useUsers } from '../hooks/useUsers';

export const UserDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { users, groups, getGroupName, updateUser, deleteUser } = useUsers();
  const [user, setUser] = useState<User | null>(null);
  const [showEditForm, setShowEditForm] = useState(false);

  useEffect(() => {
    if (id) {
      const foundUser = users.find(u => u.id === parseInt(id));
      setUser(foundUser || null);
    }
  }, [id, users]);

  const handleUpdateUser = (userData: Omit<User, 'id'>) => {
    if (user) {
      updateUser({ ...userData, id: user.id });
      setShowEditForm(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!user) return;

    try {
      await deleteUser(user.id);
      navigate('/');
    } catch (error) {
      console.error('Failed to delete user:', error);
    }
  };

  if (showEditForm && user) {
    return (
      <UserForm
        user={user}
        groups={groups}
        onSubmit={handleUpdateUser}
        onCancel={() => setShowEditForm(false)}
        mode="edit"
      />
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Пользователь не найден</h1>
            <button onClick={() => navigate('/')} className="btn-secondary">
              ← Назад к списку
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Профиль пользователя</h1>

        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-1">
              <h3 className="text-sm font-medium text-gray-500">Имя</h3>
              <p className="text-lg text-gray-800">{user.firstName}</p>
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-medium text-gray-500">Фамилия</h3>
              <p className="text-lg text-gray-800">{user.lastName}</p>
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-medium text-gray-500">Email</h3>
              <p className="text-lg text-gray-800 break-all">{user.email}</p>
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-medium text-gray-500">Группа</h3>
              <p className="text-lg text-gray-800">{getGroupName(user.groupId)}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-6 border-t border-gray-200">
            <button onClick={() => setShowEditForm(true)} className="btn-primary">
              Редактировать
            </button>
            <button onClick={handleDeleteUser} className="btn-danger">
              Удалить
            </button>
            <button onClick={() => navigate('/')} className="btn-secondary">
              ← Выйти
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
