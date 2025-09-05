import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, userEvent } from '@/test/test-utils';
import { Header } from '../Header';

describe('Landing Header', () => {
  const mockOnLoginOpen = vi.fn();
  const mockOnRegisterOpen = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders header correctly', () => {
    render(
      <Header
        onLoginOpen={mockOnLoginOpen}
        onRegisterOpen={mockOnRegisterOpen}
      />
    );

    expect(screen.getByTestId('sign-in-button')).toBeInTheDocument();
    expect(screen.getByTestId('get-started-button')).toBeInTheDocument();
  });

  it('calls onLoginOpen when sign in button is clicked', async () => {
    render(
      <Header
        onLoginOpen={mockOnLoginOpen}
        onRegisterOpen={mockOnRegisterOpen}
      />
    );

    await userEvent.click(screen.getByTestId('sign-in-button'));
    expect(mockOnLoginOpen).toHaveBeenCalled();
  });

  it('calls onRegisterOpen when get started button is clicked', async () => {
    render(
      <Header
        onLoginOpen={mockOnLoginOpen}
        onRegisterOpen={mockOnRegisterOpen}
      />
    );

    await userEvent.click(screen.getByTestId('get-started-button'));
    expect(mockOnRegisterOpen).toHaveBeenCalled();
  });
});
