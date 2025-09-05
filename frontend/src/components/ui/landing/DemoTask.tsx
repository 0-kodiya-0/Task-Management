import React from 'react';
import { Check } from 'lucide-react';

export const DemoTask: React.FC<{
  completed: boolean;
  text: string;
}> = ({ completed, text }) => (
  <div className="flex items-center space-x-3 py-2">
    <div
      className={`h-4 w-4 rounded border flex items-center justify-center ${
        completed ? 'border-gray-900 bg-gray-900' : 'border-gray-300'
      }`}
    >
      {completed && <Check className="h-3 w-3 text-white" />}
    </div>
    <span
      className={`text-sm ${
        completed ? 'line-through text-gray-500' : 'text-gray-900'
      }`}
    >
      {text}
    </span>
  </div>
);
