import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/shadcn.ui/button';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn.ui/dialog';
import { AuthError } from '../common/AuthError';
import { FormField } from './FormField';
import { registerSchema, type RegisterFormData } from '@/lib/validation';

export const RegisterForm: React.FC<{
  onSubmit: (data: RegisterFormData) => void;
  isLoading: boolean;
  error: string;
}> = ({ onSubmit, isLoading, error }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  return (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Create Account</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {error && <AuthError error={error} />}
        <FormField
          type="text"
          placeholder="Name"
          register={register('name')}
          error={errors.name?.message}
        />
        <FormField
          type="email"
          placeholder="Email"
          register={register('email')}
          error={errors.email?.message}
        />
        <FormField
          type="password"
          placeholder="Password (min 6 characters)"
          register={register('password')}
          error={errors.password?.message}
        />
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>
    </DialogContent>
  );
};
