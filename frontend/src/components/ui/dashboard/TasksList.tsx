import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn.ui/card';
import type { Task } from '@/services/api.types';
import { EmptyState } from '../common/EmptyState';
import { TaskItem } from '../common/TaskItem';

export const TasksList: React.FC<{
  tasks: Task[];
  onToggleTask: (id: string, completed: boolean) => void;
  onDeleteTask: (id: string) => void;
}> = ({ tasks, onToggleTask, onDeleteTask }) => (
  <Card>
    <CardHeader>
      <CardTitle>Your Tasks</CardTitle>
    </CardHeader>
    <CardContent>
      {tasks.length === 0 ? (
        <EmptyState message="No tasks yet. Create your first task above!" />
      ) : (
        <div className="space-y-3">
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
