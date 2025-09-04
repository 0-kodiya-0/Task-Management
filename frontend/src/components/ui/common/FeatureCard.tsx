import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn.ui/card';

export const FeatureCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBgColor: string;
}> = ({ icon, title, description, iconBgColor }) => (
  <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
    <CardHeader>
      <div className={`${iconBgColor} rounded-lg p-3 w-fit`}>{icon}</div>
      <CardTitle className="text-xl">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-gray-600">{description}</p>
    </CardContent>
  </Card>
);
