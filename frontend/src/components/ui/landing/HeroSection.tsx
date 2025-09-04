import React from 'react';
import { Button } from '@/components/shadcn.ui/button';

export const HeroSection: React.FC<{ onGetStarted: () => void }> = ({
  onGetStarted,
}) => (
  <div className="text-center mb-16">
    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
      Organize Your Tasks
      <span className="block text-primary">Simply & Effectively</span>
    </h1>
    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
      Stay on top of your tasks with our clean, minimal task management app. No
      complexity, just pure productivity.
    </p>
    <Button size="lg" className="text-lg px-8 py-3" onClick={onGetStarted}>
      Start Managing Tasks
    </Button>
  </div>
);
