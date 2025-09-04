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
    <DialogContent
      className="sm:max-w-md rounded-2xl bg-white/95 backdrop-blur-sm border-0 shadow-xl"
      data-testid="register-form"
    >
      <DialogHeader>
        <DialogTitle className="text-xl text-center text-gray-800">
          Create Account
        </DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {error && <AuthError error={error} />}
        <FormField
          type="text"
          placeholder="Full name"
          register={register('name')}
          error={errors.name?.message}
          testId="register-name"
        />
        <FormField
          type="email"
          placeholder="Email address"
          register={register('email')}
          error={errors.email?.message}
          testId="register-email"
        />
        <FormField
          type="password"
          placeholder="Password (min 6 characters)"
          register={register('password')}
          error={errors.password?.message}
          testId="register-password"
        />
        <Button
          type="submit"
          className="w-full rounded-xl h-11 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
          disabled={isLoading}
          data-testid="register-submit-button"
        >
          {isLoading ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>
    </DialogContent>
  );
};
