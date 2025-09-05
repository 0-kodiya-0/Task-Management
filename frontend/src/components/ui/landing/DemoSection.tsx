import React from 'react';
import { Button } from '@/components/shadcn.ui/button';
import { DemoTask } from './DemoTask';

export const DemoSection: React.FC<{ onTryNow: () => void }> = ({
  onTryNow,
}) => (
  <div className="py-20">
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-semibold text-gray-900 text-center mb-8">
        Preview
      </h2>
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <div className="space-y-3">
          <DemoTask completed={true} text="Morning workout" />
          <DemoTask completed={false} text="Review project proposal" />
          <DemoTask completed={false} text="Buy groceries" />
        </div>
      </div>
      <div className="text-center">
        <Button
          onClick={onTryNow}
          className="bg-gray-900 hover:bg-gray-800 text-white h-10 px-6"
        >
          Try Now
        </Button>
      </div>
    </div>
  </div>
);
