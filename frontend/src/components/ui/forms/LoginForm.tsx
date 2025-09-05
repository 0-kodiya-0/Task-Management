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
      className="sm:max-w-md rounded-2xl bg-white/95 backdrop-blur-sm border-0 shadow-xl"
      data-testid="login-form"
    >
      <DialogHeader>
        <DialogTitle className="text-xl text-center text-gray-800">
          Welcome Back
        </DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
          className="w-full rounded-xl h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
          disabled={isLoading}
          data-testid="login-submit-button"
        >
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>
    </DialogContent>
  );
};
