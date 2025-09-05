import React from 'react';
import { CheckCircle, Plus, Trash2 } from 'lucide-react';
import { FeatureCard } from './FeatureCard';

export const FeaturesSection: React.FC = () => (
  <div className="py-20">
    <div className="grid md:grid-cols-3 gap-12 max-w-4xl mx-auto">
      <FeatureCard
        icon={<Plus className="h-5 w-5 text-gray-700" />}
        title="Add Tasks"
        description="Quickly capture what needs to be done with a simple, focused interface."
      />
      <FeatureCard
        icon={<CheckCircle className="h-5 w-5 text-gray-700" />}
        title="Track Progress"
        description="Mark tasks complete and see your progress with clean visual feedback."
      />
      <FeatureCard
        icon={<Trash2 className="h-5 w-5 text-gray-700" />}
        title="Stay Organized"
        description="Remove completed tasks to maintain focus on what's important."
      />
    </div>
  </div>
);
