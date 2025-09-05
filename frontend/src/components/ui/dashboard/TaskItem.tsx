import React from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/shadcn.ui/button';
import { Checkbox } from '@/components/shadcn.ui/checkbox';
import type { Task } from '@/services/api.types';

export const TaskItem: React.FC<{
  task: Task;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
}> = ({ task, onToggle, onDelete }) => (
  <div
    className="flex items-center space-x-3 p-4 bg-white border border-gray-200 hover:border-gray-300 transition-colors"
    data-testid="task-item"
  >
    <Checkbox
      checked={task.completed}
      onCheckedChange={checked => onToggle(task._id, Boolean(checked))}
      data-testid="task-checkbox"
    />
    <div className="flex-1 min-w-0">
      <p
        className={`text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}
        data-testid="task-title"
      >
        {task.title}
      </p>
    </div>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onDelete(task._id)}
      className="text-gray-400 hover:text-red-600 h-8 w-8 p-0"
      data-testid="delete-task-button"
    >
      <Trash2 className="h-4 w-4" />
    </Button>
  </div>
);
