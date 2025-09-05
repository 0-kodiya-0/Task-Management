import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn.ui/card';
import type { Task } from '@/services/api.types';
import { EmptyState } from '../common/EmptyState';
import { TaskItem } from '../dashboard/TaskItem';

export const TasksList: React.FC<{
  tasks: Task[];
  onToggleTask: (id: string, completed: boolean) => void;
  onDeleteTask: (id: string) => void;
}> = ({ tasks, onToggleTask, onDeleteTask }) => (
  <Card className="bg-white border border-gray-200" data-testid="tasks-list">
    <CardHeader className="pb-4">
      <CardTitle className="text-lg font-semibold text-gray-900">
        Tasks
      </CardTitle>
    </CardHeader>
    <CardContent className="pt-0">
      {tasks.length === 0 ? (
        <EmptyState message="No tasks yet. Add your first task above." />
      ) : (
        <div className="space-y-2">
          {tasks.map(task => (
            <TaskItem
              key={task._id}
              task={task}
              onToggle={onToggleTask}
              onDelete={onDeleteTask}
            />
          ))}
        </div>
      )}
    </CardContent>
  </Card>
);
