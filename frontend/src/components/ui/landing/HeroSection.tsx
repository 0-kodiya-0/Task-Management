import React from 'react';
import { Button } from '@/components/shadcn.ui/button';

export const HeroSection: React.FC<{ onGetStarted: () => void }> = ({
  onGetStarted,
}) => (
  <div className="text-center py-24">
    <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 tracking-tight">
      Simple Task
      <span className="block text-gray-600">Management</span>
    </h1>
    <p className="text-lg text-gray-600 mb-12 max-w-lg mx-auto">
      Focus on what matters. Clean interface, zero clutter.
    </p>
    <Button
      size="lg"
      className="bg-gray-900 hover:bg-gray-800 text-white h-12 px-8 text-base font-medium"
      onClick={onGetStarted}
    >
      Start Now
    </Button>
  </div>
);
