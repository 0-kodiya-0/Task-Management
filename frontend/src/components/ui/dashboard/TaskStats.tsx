import React from 'react';
import { Card, CardContent } from '@/components/shadcn.ui/card';
import { CircularProgress } from '../common/CircularProgress';

export const TaskStats: React.FC<{
  totalTasks: number;
  completedTasks: number;
}> = ({ totalTasks, completedTasks }) => {
  const progressPercentage =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <Card
      className="mb-8 bg-white border border-gray-200"
      data-testid="task-stats"
    >
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="grid grid-cols-3 gap-8">
            <div>
              <p
                className="text-2xl font-bold text-gray-900"
                data-testid="total-tasks"
              >
                {totalTasks}
              </p>
              <p className="text-xs text-gray-500">Total</p>
            </div>
            <div>
              <p
                className="text-2xl font-bold text-gray-900"
                data-testid="completed-tasks"
              >
                {completedTasks}
              </p>
              <p className="text-xs text-gray-500">Complete</p>
            </div>
            <div>
              <p
                className="text-2xl font-bold text-gray-900"
                data-testid="remaining-tasks"
              >
                {totalTasks - completedTasks}
              </p>
              <p className="text-xs text-gray-500">Remaining</p>
            </div>
          </div>
          <CircularProgress
            value={progressPercentage}
            size={80}
            data-testid="progress-circle"
          />
        </div>
      </CardContent>
    </Card>
  );
};
