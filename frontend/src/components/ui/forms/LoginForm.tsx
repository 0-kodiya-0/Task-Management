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
import { loginSchema, type LoginFormData } from '@/lib/validation';

export const LoginForm: React.FC<{
  onSubmit: (data: LoginFormData) => void;
  isLoading: boolean;
  error: string;
}> = ({ onSubmit, isLoading, error }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  return (
    <DialogContent
      className="sm:max-w-md bg-white border border-gray-200"
      data-testid="login-form"
    >
      <DialogHeader>
        <DialogTitle className="text-xl font-semibold text-gray-900 text-center">
          Sign In
        </DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
        {error && <AuthError error={error} />}
        <FormField
          type="email"
          placeholder="Email address"
          register={register('email')}
          error={errors.email?.message}
          testId="login-email"
        />
        <FormField
          type="password"
          placeholder="Password"
          register={register('password')}
          error={errors.password?.message}
          testId="login-password"
        />
        <Button
          type="submit"
          className="w-full bg-gray-900 hover:bg-gray-800 text-white h-10"
          disabled={isLoading}
          data-testid="login-submit-button"
        >
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>
    </DialogContent>
  );
};
