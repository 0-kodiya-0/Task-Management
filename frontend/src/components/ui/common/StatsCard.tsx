import React from 'react';
import { Card, CardContent } from '@/components/shadcn.ui/card';

export const StatsCard: React.FC<{
  value: number;
  label: string;
  color?: 'primary' | 'green' | 'orange';
}> = ({ value, label, color = 'primary' }) => {
  const colorClasses = {
    primary: 'text-primary',
    green: 'text-green-600',
    orange: 'text-orange-600',
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="text-center">
          <p className={`text-3xl font-bold ${colorClasses[color]}`}>{value}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
};
