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
  <Card
    className="bg-gradient-to-b from-white/70 to-gray-50/70 backdrop-blur-sm border-0 shadow-sm"
    data-testid="tasks-list"
  >
    <CardHeader>
      <CardTitle className="text-gray-800">Your Tasks</CardTitle>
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
