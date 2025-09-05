import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, userEvent, waitFor } from '@/test/test-utils';
import { AddTaskForm } from '../AddTaskForm';

describe('AddTaskForm', () => {
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders form correctly', () => {
    render(<AddTaskForm onSubmit={mockOnSubmit} />);

    expect(screen.getByTestId('add-task-form')).toBeInTheDocument();
    expect(screen.getByTestId('task-input')).toBeInTheDocument();
    expect(screen.getByTestId('add-task-button')).toBeInTheDocument();
  });

  it('submits form with valid input', async () => {
    render(<AddTaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByTestId('task-input');
    const submitButton = screen.getByTestId('add-task-button');

    await userEvent.type(input, 'New Task');
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalled();
    });

    // Check the form data explicitly
    const formData = mockOnSubmit.mock.calls[0][0];
    expect(formData).toEqual({ title: 'New Task' });
  });

  it('clears input after submission', async () => {
    render(<AddTaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByTestId('task-input') as HTMLInputElement;
    const submitButton = screen.getByTestId('add-task-button');

    await userEvent.type(input, 'New Task');

    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(input.value).toBe('');
    });

    const formData = mockOnSubmit.mock.calls[0][0];
    expect(formData).toEqual({ title: 'New Task' });
  });

  it('shows validation error for empty input', async () => {
    render(<AddTaskForm onSubmit={mockOnSubmit} />);

    const submitButton = screen.getByTestId('add-task-button');
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByTestId('error-message')).toBeInTheDocument();
    });
  });
});
