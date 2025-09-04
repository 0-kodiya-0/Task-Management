import React from 'react';
import { StatsCard } from '../common/StatsCard';

export const TaskStats: React.FC<{
  totalTasks: number;
  completedTasks: number;
}> = ({ totalTasks, completedTasks }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
    <StatsCard value={totalTasks} label="Total Tasks" />
    <StatsCard value={completedTasks} label="Completed" color="green" />
    <StatsCard
      value={totalTasks - completedTasks}
      label="Remaining"
      color="orange"
    />
  </div>
);
