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
      className="rounded-xl h-11 border-gray-200 bg-white/70 backdrop-blur-sm focus:bg-white transition-all"
      data-testid={testId}
    />
    {error && (
      <ErrorMessage
        message={error}
        className="text-red-600 text-sm mt-2 bg-red-50/80 p-3 rounded-lg backdrop-blur-sm"
      />
    )}
  </div>
);
