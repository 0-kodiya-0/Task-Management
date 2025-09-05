import { Input } from '@/components/shadcn.ui/input';
import React from 'react';
import { ErrorMessage } from '../common/ErrorMessage';
import type { UseFormRegisterReturn } from 'react-hook-form';

export const FormField: React.FC<{
  type: string;
  placeholder: string;
  register: UseFormRegisterReturn;
  error?: string;
  testId?: string;
}> = ({ type, placeholder, register, error, testId }) => (
  <div>
    <Input
      type={type}
      placeholder={placeholder}
      {...register}
      className="h-10 border-gray-300 focus:border-gray-900"
      data-testid={testId}
    />
    {error && (
      <ErrorMessage message={error} className="text-red-600 text-xs mt-2" />
    )}
  </div>
);
