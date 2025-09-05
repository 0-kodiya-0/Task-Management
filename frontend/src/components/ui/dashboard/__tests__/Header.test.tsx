import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, userEvent } from '@/test/test-utils';
import { Header } from '../Header';

describe('Header', () => {
  const mockOnLogout = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders header correctly', () => {
    render(<Header userName="John Doe" onLogout={mockOnLogout} />);

    expect(screen.getByTestId('user-name-welcome').textContent).toBe(
      'Welcome back, John Doe'
    );
    expect(screen.getByTestId('user-name-hi').textContent).toBe('Hi, John Doe');
    expect(screen.getByTestId('logout-button')).toBeInTheDocument();
  });

  it('calls onLogout when logout button is clicked', async () => {
    render(<Header userName="John Doe" onLogout={mockOnLogout} />);

    await userEvent.click(screen.getByTestId('logout-button'));
    expect(mockOnLogout).toHaveBeenCalled();
  });
});
