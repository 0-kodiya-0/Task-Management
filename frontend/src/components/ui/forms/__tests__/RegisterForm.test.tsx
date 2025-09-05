import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  render,
  screen,
  userEvent,
  waitFor,
  DialogWrapper,
} from '@/test/test-utils';
import { RegisterForm } from '../RegisterForm';
import type { ComponentProps } from 'react';

describe('RegisterForm', () => {
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderRegisterForm = (
    props: Omit<
      ComponentProps<typeof RegisterForm>,
      'onSubmit' | 'isLoading' | 'error'
    > = {}
  ) => {
    return render(
      <DialogWrapper>
        <RegisterForm
          onSubmit={mockOnSubmit}
          isLoading={false}
          error=""
          {...props}
        />
      </DialogWrapper>
    );
  };

  it('renders register form correctly', () => {
    renderRegisterForm();

    expect(screen.getByTestId('register-form')).toBeInTheDocument();
    expect(screen.getByTestId('register-name')).toBeInTheDocument();
    expect(screen.getByTestId('register-email')).toBeInTheDocument();
    expect(screen.getByTestId('register-password')).toBeInTheDocument();
    expect(screen.getByTestId('register-submit-button')).toBeInTheDocument();
  });

  it('submits form with valid data', async () => {
    renderRegisterForm();

    // Fill the form
    await userEvent.type(screen.getByTestId('register-name'), 'John Doe');
    await userEvent.type(
      screen.getByTestId('register-email'),
      'john@example.com'
    );
    await userEvent.type(
      screen.getByTestId('register-password'),
      'password123'
    );

    await userEvent.click(screen.getByTestId('register-submit-button'));

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalled();
    });

    const formData = mockOnSubmit.mock.calls[0][0];
    expect(formData).toEqual({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
    });
  });

  it('shows loading state', () => {
    renderRegisterForm({ isLoading: true });

    const submitButton = screen.getByTestId('register-submit-button');
    expect(submitButton).toBeDisabled();
    expect(submitButton).toHaveTextContent('Creating account...');
  });

  it('displays error message', () => {
    renderRegisterForm({ error: 'Email already exists' });

    expect(screen.getByTestId('error-message')).toHaveTextContent(
      'Email already exists'
    );
  });
});
