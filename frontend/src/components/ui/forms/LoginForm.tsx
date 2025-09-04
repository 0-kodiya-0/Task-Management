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
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Sign In</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {error && <AuthError error={error} />}
        <FormField
          type="email"
          placeholder="Email"
          register={register('email')}
          error={errors.email?.message}
        />
        <FormField
          type="password"
          placeholder="Password"
          register={register('password')}
          error={errors.password?.message}
        />
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>
    </DialogContent>
  );
};
