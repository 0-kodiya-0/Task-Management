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
  <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/70 backdrop-blur-sm rounded-2xl hover:translate-y-[-2px]">
    <CardHeader className="pb-4">
      <div className={`${iconBgColor} rounded-xl p-3 w-fit`}>{icon}</div>
      <CardTitle className="text-xl text-gray-800">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </CardContent>
  </Card>
);
