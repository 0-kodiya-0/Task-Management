import React from 'react';
import { Progress } from '@/components/shadcn.ui/progress';
import { Card, CardContent } from '@/components/shadcn.ui/card';

export const TaskStats: React.FC<{
  totalTasks: number;
  completedTasks: number;
}> = ({ totalTasks, completedTasks }) => {
  const progressPercentage =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <Card
      className="mb-8 bg-gradient-to-r from-blue-50/50 to-indigo-50/50 border-0 shadow-sm"
      data-testid="task-stats"
    >
      <CardContent className="pt-6">
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="text-center">
              <p
                className="text-2xl font-bold text-gray-900"
                data-testid="total-tasks"
              >
                {totalTasks}
              </p>
              <p className="text-sm text-gray-600">Total Tasks</p>
            </div>
            <div className="text-center">
              <p
                className="text-2xl font-bold text-green-600"
                data-testid="completed-tasks"
              >
                {completedTasks}
              </p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
            <div className="text-center">
              <p
                className="text-2xl font-bold text-orange-600"
                data-testid="remaining-tasks"
              >
                {totalTasks - completedTasks}
              </p>
              <p className="text-sm text-gray-600">Remaining</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Progress</span>
              <span data-testid="progress-percentage">
                {Math.round(progressPercentage)}%
              </span>
            </div>
            <Progress
              value={progressPercentage}
              className="h-3"
              data-testid="progress-bar"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
