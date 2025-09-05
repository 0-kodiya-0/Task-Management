import { describe, it, expect } from 'vitest';
import { render, screen } from '@/test/test-utils';
import { TaskStats } from '../TaskStats';

describe('TaskStats', () => {
  it('renders stats correctly', () => {
    render(<TaskStats totalTasks={5} completedTasks={3} />);

    expect(screen.getByTestId('task-stats')).toBeInTheDocument();
    expect(screen.getByTestId('total-tasks')).toHaveTextContent('5');
    expect(screen.getByTestId('completed-tasks')).toHaveTextContent('3');
    expect(screen.getByTestId('remaining-tasks')).toHaveTextContent('2');
  });

  it('calculates progress percentage correctly', () => {
    render(<TaskStats totalTasks={10} completedTasks={7} />);

    expect(screen.getByTestId('progress-circle-percentage')).toHaveTextContent(
      '70%'
    );
  });

  it('shows 0% when no tasks', () => {
    render(<TaskStats totalTasks={0} completedTasks={0} />);

    expect(screen.getByTestId('progress-circle-percentage')).toHaveTextContent(
      '0%'
    );
  });

  it('renders progress bar', () => {
    render(<TaskStats totalTasks={4} completedTasks={2} />);

    expect(screen.getByTestId('progress-circle')).toBeInTheDocument();
  });
});
