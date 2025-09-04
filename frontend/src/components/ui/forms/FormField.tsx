import { Input } from '@/components/shadcn.ui/input';
import React from 'react';
import { ErrorMessage } from '../common/ErrorMessage';
import type { UseFormRegisterReturn } from 'react-hook-form';

export const FormField: React.FC<{
  type: string;
  placeholder: string;
  register: UseFormRegisterReturn;
  error?: string;
}> = ({ type, placeholder, register, error }) => (
  <div>
    <Input type={type} placeholder={placeholder} {...register} />
    {error && (
      <ErrorMessage message={error} className="text-red-600 text-sm mt-1" />
    )}
  </div>
);
