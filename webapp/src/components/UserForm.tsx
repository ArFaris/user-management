import React, { useState } from 'react';
import type { User, Group } from '../types';

interface UserFormProps {
  user?: User | null;
  groups: Group[];
  onSubmit: (userData: Omit<User, 'id'>) => void;
  onCancel: () => void;
  mode: 'add' | 'edit';
}

export const UserForm: React.FC<UserFormProps> = ({ user, groups, onSubmit, onCancel, mode }) => {
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    groupId: user?.groupId || null,
  });

  const [errors, setErrors] = useState<{
    firstName?: string;
    lastName?: string;
    email?: string;
  }>({});

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const validateField = (field: keyof typeof errors, value: string) => {
    const newErrors = { ...errors };

    switch (field) {
      case 'firstName':
        if (!value.trim()) {
          newErrors.firstName = 'Имя обязательно';
        } else {
          delete newErrors.firstName;
        }
        break;

      case 'lastName':
        if (!value.trim()) {
          newErrors.lastName = 'Фамилия обязательна';
        } else {
          delete newErrors.lastName;
        }
        break;

      case 'email':
        if (!value.trim()) {
          newErrors.email = 'Email обязателен';
        } else if (!validateEmail(value)) {
          newErrors.email = 'Email должен содержать только латинские буквы и символы @ .';
        } else {
          delete newErrors.email;
        }
        break;
    }

    setErrors(newErrors);
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    if (field === 'email' || field === 'firstName' || field === 'lastName') {
      validateField(field, value);
    }
  };

  const handleSubmit = () => {
    validateField('firstName', formData.firstName);
    validateField('lastName', formData.lastName);
    validateField('email', formData.email);

    if (
      Object.keys(errors).length > 0 ||
      !formData.firstName ||
      !formData.lastName ||
      !formData.email
    ) {
      return;
    }

    const submitData = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      groupId: formData.groupId ? Number(formData.groupId) : null,
    };

    onSubmit(submitData);
  };

  const isFormValid =
    formData.firstName && formData.lastName && formData.email && Object.keys(errors).length === 0;

  const title = mode === 'add' ? 'Добавить пользователя' : 'Редактировать пользователя';

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">{title}</h1>

        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
          <div className="space-y-6">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                Имя *
              </label>
              <input
                id="firstName"
                type="text"
                placeholder="Введите имя"
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors ${
                  errors.firstName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                value={formData.firstName}
                onChange={e => handleChange('firstName', e.target.value)}
                onBlur={() => validateField('firstName', formData.firstName)}
              />
              {errors.firstName && <p className="text-red-600 text-sm mt-2">{errors.firstName}</p>}
            </div>

            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                Фамилия *
              </label>
              <input
                id="lastName"
                type="text"
                placeholder="Введите фамилию"
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors ${
                  errors.lastName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                value={formData.lastName}
                onChange={e => handleChange('lastName', e.target.value)}
                onBlur={() => validateField('lastName', formData.lastName)}
              />
              {errors.lastName && <p className="text-red-600 text-sm mt-2">{errors.lastName}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                id="email"
                type="email"
                placeholder="example@mail.com (только латинские буквы)"
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors ${
                  errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                value={formData.email}
                onChange={e => handleChange('email', e.target.value)}
                onBlur={() => validateField('email', formData.email)}
              />
              {errors.email && <p className="text-red-600 text-sm mt-2">{errors.email}</p>}
              {!errors.email && formData.email && (
                <p className="text-green-600 text-sm mt-2">Email корректен</p>
              )}
            </div>

            <div>
              <label htmlFor="groupId" className="block text-sm font-medium text-gray-700 mb-2">
                Группа
              </label>
              <select
                id="groupId"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
                value={formData.groupId || ''}
                onChange={e =>
                  setFormData(prev => ({
                    ...prev,
                    groupId: e.target.value ? Number(e.target.value) : null,
                  }))
                }
              >
                <option value="">Без группы</option>
                {groups.map(group => (
                  <option key={group.id} value={group.id}>
                    {group.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-3 mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handleSubmit}
              disabled={!isFormValid}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                isFormValid
                  ? 'bg-teal-500 text-white hover:bg-teal-600'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Сохранить
            </button>
            <button
              onClick={onCancel}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Отмена
            </button>
          </div>

          <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-blue-800 text-sm">
              Поля помеченные * обязательны для заполнения. Email должен содержать только латинские
              буквы и символы @ .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
