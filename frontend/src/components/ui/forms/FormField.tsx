import { Input } from '@/components/shadcn.ui/input';
import React from 'react';
import { ErrorMessage } from '../common/ErrorMessage';

export const FormField: React.FC<{
  type: string;
  placeholder: string;
  register: any;
  error?: string;
}> = ({ type, placeholder, register, error }) => (
  <div>
    <Input type={type} placeholder={placeholder} {...register} />
    {error && <ErrorMessage message={error} />}
  </div>
);
