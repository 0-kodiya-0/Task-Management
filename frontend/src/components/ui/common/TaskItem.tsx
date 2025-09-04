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
  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
    <Checkbox
      checked={task.completed}
      onCheckedChange={checked => onToggle(task._id, Boolean(checked))}
    />
    <div className="flex-1 min-w-0">
      <p
        className={`text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}
      >
        {task.title}
      </p>
    </div>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onDelete(task._id)}
      className="text-red-500 hover:text-red-700 hover:bg-red-50"
    >
      <Trash2 className="h-4 w-4" />
    </Button>
  </div>
);
