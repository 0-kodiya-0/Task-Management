import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@/test/test-utils';
import App from '../App';

vi.mock('@/contexts/AuthContext');
vi.mock('@/services/api');

import { mockUseAuth } from '@/contexts/__mocks__/AuthContext';

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders app correctly', () => {
    mockUseAuth.mockReturnValue({
      isAuthenticated: false,
      isLoading: false,
      user: null,
      login: vi.fn(),
      logout: vi.fn(),
    });
    render(<App />, { withoutRouter: true });
    expect(screen.getByTestId('app')).toBeInTheDocument();
  });

  it('shows loading screen when loading', () => {
    mockUseAuth.mockReturnValue({ isAuthenticated: false, isLoading: true });
    render(<App />, { withoutRouter: true });
    expect(screen.getByTestId('loading-screen')).toBeInTheDocument();
  });
});
