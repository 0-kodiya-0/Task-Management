import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  render,
  screen,
  userEvent,
  waitFor,
  DialogWrapper,
} from '@/test/test-utils';
import { LoginForm } from '../LoginForm';
import type { ComponentProps } from 'react';

describe('LoginForm', () => {
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderLoginForm = (
    props: Omit<
      ComponentProps<typeof LoginForm>,
      'onSubmit' | 'isLoading' | 'error'
    > = {}
  ) => {
    return render(
      <DialogWrapper>
        <LoginForm
          onSubmit={mockOnSubmit}
          isLoading={false}
          error=""
          {...props}
        />
      </DialogWrapper>
    );
  };

  it('renders login form correctly', () => {
    renderLoginForm();

    expect(screen.getByTestId('login-form')).toBeInTheDocument();
    expect(screen.getByTestId('login-email')).toBeInTheDocument();
    expect(screen.getByTestId('login-password')).toBeInTheDocument();
    expect(screen.getByTestId('login-submit-button')).toBeInTheDocument();
  });

  it('submits form with valid credentials', async () => {
    renderLoginForm();

    // Fill the form
    await userEvent.type(screen.getByTestId('login-email'), 'test@example.com');
    await userEvent.type(screen.getByTestId('login-password'), 'password123');

    // Submit
    await userEvent.click(screen.getByTestId('login-submit-button'));

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalled();
    });

    const formData = mockOnSubmit.mock.calls[0][0];
    expect(formData).toEqual({
      email: 'test@example.com',
      password: 'password123',
    });
  });

  it('shows loading state', () => {
    renderLoginForm({ isLoading: true });

    const submitButton = screen.getByTestId('login-submit-button');
    expect(submitButton).toBeDisabled();
    expect(submitButton).toHaveTextContent('Signing in...');
  });

  it('displays error message', () => {
    renderLoginForm({ error: 'Invalid credentials' });

    expect(screen.getByTestId('error-message')).toHaveTextContent(
      'Invalid credentials'
    );
  });
});
