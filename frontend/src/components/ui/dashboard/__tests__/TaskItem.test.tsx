import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, userEvent } from '@/test/test-utils';
import { TaskItem } from '../TaskItem';
import { mockTasks } from '@/test/setup';

describe('TaskItem', () => {
  const mockOnToggle = vi.fn();
  const mockOnDelete = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders task item correctly', () => {
    render(
      <TaskItem
        task={mockTasks[0]}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByTestId('task-item')).toBeInTheDocument();
    expect(screen.getByTestId('task-title')).toHaveTextContent('Test Task 1');
    expect(screen.getByTestId('task-checkbox')).toBeInTheDocument();
    expect(screen.getByTestId('delete-task-button')).toBeInTheDocument();
  });

  it('shows completed task with line-through style', () => {
    render(
      <TaskItem
        task={mockTasks[1]}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    const taskTitle = screen.getByTestId('task-title');
    expect(taskTitle).toHaveClass('line-through');
  });

  it('calls onToggle when checkbox is clicked', async () => {
    render(
      <TaskItem
        task={mockTasks[0]}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    await userEvent.click(screen.getByTestId('task-checkbox'));
    expect(mockOnToggle).toHaveBeenCalledWith('1', true);
  });

  it('calls onDelete when delete button is clicked', async () => {
    render(
      <TaskItem
        task={mockTasks[0]}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
      />
    );

    await userEvent.click(screen.getByTestId('delete-task-button'));
    expect(mockOnDelete).toHaveBeenCalledWith('1');
  });
});
