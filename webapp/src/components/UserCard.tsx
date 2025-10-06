import React from 'react';
import type { User } from '../types';

interface UserCardProps {
  user: User;
  getGroupName: (groupId: number | null) => string;
  onClick: () => void;
}

export const UserCard: React.FC<UserCardProps> = ({ user, getGroupName, onClick }) => {
  return (
    <div
      className="bg-white p-8 rounded-xl card-hover shadow-lg mx-auto w-full max-w-sm"
      onClick={onClick}
    >
      <div className="text-center space-y-4">
        <div className="space-y-2">
          <h3 className="font-bold text-xl text-gray-800">
            {user.firstName} {user.lastName}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">{user.email}</p>
        </div>

        <div className="pt-4">
          {user.groupId ? (
            <span className="inline-block bg-teal-500 text-white text-sm px-4 py-2 rounded-full font-medium shadow-md">
              {getGroupName(user.groupId)}
            </span>
          ) : (
            <span className="text-gray-400 text-sm">Без группы</span>
          )}
        </div>
      </div>
    </div>
  );
};
