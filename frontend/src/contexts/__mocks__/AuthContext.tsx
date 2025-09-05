import React from 'react';
import { vi } from 'vitest';

export const mockUseAuth = vi.fn().mockReturnValue({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  login: vi.fn(),
  logout: vi.fn(),
});

export const useAuth = mockUseAuth;

export const AuthProvider = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
);
