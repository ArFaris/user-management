import React from 'react';
import type { SortConfig } from '../types';

interface SearchAndSortProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sortConfig: SortConfig;
  onSortChange: (field: SortConfig['field']) => void;
}

export const SearchAndSort: React.FC<SearchAndSortProps> = ({
  searchTerm,
  onSearchChange,
  sortConfig,
  onSortChange,
}) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="flex-1 w-full">
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
            Поиск пользователей
          </label>
          <input
            id="search"
            type="text"
            placeholder="Введите имя, фамилию или email..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
            value={searchTerm}
            onChange={e => onSearchChange(e.target.value)}
          />
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <div className="flex-1 md:flex-none">
            <label className="block text-sm font-medium text-gray-700 mb-2">Сортировка</label>
            <select
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
              value={sortConfig.field}
              onChange={e => onSortChange(e.target.value as SortConfig['field'])}
            >
              <option value="firstName">По имени</option>
              <option value="lastName">По фамилии</option>
              <option value="email">По email</option>
              <option value="groupId">По группе</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => onSortChange(sortConfig.field)}
              className="btn-primary"
              title={sortConfig.order === 'asc' ? 'По возрастанию' : 'По убыванию'}
            >
              {sortConfig.order === 'asc' ? '↑' : '↓'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
