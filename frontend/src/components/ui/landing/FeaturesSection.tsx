import React from 'react';
import { CheckCircle, Plus, Trash2 } from 'lucide-react';
import { FeatureCard } from './FeatureCard';

export const FeaturesSection: React.FC = () => (
  <div className="grid md:grid-cols-3 gap-8 mb-16">
    <FeatureCard
      icon={<Plus className="h-6 w-6 text-green-600" />}
      title="Quick Add"
      description="Add tasks instantly with our streamlined interface. No complicated forms or unnecessary fields."
      iconBgColor="bg-green-100"
    />
    <FeatureCard
      icon={<CheckCircle className="h-6 w-6 text-blue-600" />}
      title="Track Progress"
      description="Mark tasks as complete and watch your productivity soar. Simple checkbox interactions."
      iconBgColor="bg-blue-100"
    />
    <FeatureCard
      icon={<Trash2 className="h-6 w-6 text-red-600" />}
      title="Clean Up"
      description="Remove completed or unwanted tasks with a single click. Keep your list focused."
      iconBgColor="bg-red-100"
    />
  </div>
);
