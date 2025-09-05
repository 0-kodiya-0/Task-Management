import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@/test/test-utils';
import { TasksList } from '../TasksList';
import { mockTasks } from '@/test/setup';

describe('TasksList', () => {
  const mockOnToggle = vi.fn();
  const mockOnDelete = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders tasks list correctly', () => {
    render(
      <TasksList
        tasks={mockTasks}
        onToggleTask={mockOnToggle}
        onDeleteTask={mockOnDelete}
      />
    );

    expect(screen.getByTestId('tasks-list')).toBeInTheDocument();
    expect(screen.getAllByTestId('task-item')).toHaveLength(2);
  });

  it('shows empty state when no tasks', () => {
    render(
      <TasksList
        tasks={[]}
        onToggleTask={mockOnToggle}
        onDeleteTask={mockOnDelete}
      />
    );

    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
  });
});
