import React from 'react';
import { Button } from '@/components/shadcn.ui/button';

export const HeroSection: React.FC<{ onGetStarted: () => void }> = ({
  onGetStarted,
}) => (
  <div className="text-center mb-20">
    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
      Organize Your Tasks
      <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Simply & Effectively
      </span>
    </h1>
    <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
      Stay on top of your tasks with our clean, minimal task management app. No
      complexity, just pure productivity.
    </p>
    <Button
      size="lg"
      className="text-lg px-10 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-300"
      onClick={onGetStarted}
    >
      Start Managing Tasks
    </Button>
  </div>
);
