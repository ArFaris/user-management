import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { User } from '../types';
import { UserCard } from './UserCard';
import { SearchAndSort } from './SearchAndSort';
import { UserForm } from './UserForm';
import { useUsers } from '../hooks/useUsers';

export const UserListPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    users,
    groups,
    searchTerm,
    setSearchTerm,
    sortConfig,
    handleSort,
    filteredAndSortedUsers,
    getGroupName,
    addUser,
  } = useUsers();

  const [showUserForm, setShowUserForm] = useState(false);

  const handleUserClick = (user: User) => {
    navigate(`/users/${user.id}`);
  };

  const handleAddUser = (userData: Omit<User, 'id'>) => {
    addUser(userData);
    setShowUserForm(false);
  };

  if (showUserForm) {
    return (
      <UserForm
        groups={groups}
        onSubmit={handleAddUser}
        onCancel={() => setShowUserForm(false)}
        mode="add"
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Список пользователей</h1>
            <p className="text-gray-600">Всего пользователей: {users.length}</p>
          </div>
          <button onClick={() => setShowUserForm(true)} className="btn-primary text-lg px-6 py-3">
            + Добавить пользователя
          </button>
        </div>

        <SearchAndSort
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          sortConfig={sortConfig}
          onSortChange={handleSort}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          {filteredAndSortedUsers.map(user => (
            <UserCard
              key={user.id}
              user={user}
              getGroupName={getGroupName}
              onClick={() => handleUserClick(user)}
            />
          ))}
        </div>

        {filteredAndSortedUsers.length === 0 && (
          <div className="text-center py-16 text-gray-500 bg-white rounded-xl border border-gray-200">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl mb-2">Пользователи не найдены</p>
            <p className="text-gray-400">Попробуйте изменить параметры поиска</p>
          </div>
        )}
      </div>
    </div>
  );
};
