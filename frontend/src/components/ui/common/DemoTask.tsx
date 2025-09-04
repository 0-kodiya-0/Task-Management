import React from 'react';
import { CheckCircle } from 'lucide-react';

export const DemoTask: React.FC<{
  completed: boolean;
  text: string;
}> = ({ completed, text }) => (
  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
    <div
      className={`h-4 w-4 rounded border-2 ${
        completed
          ? 'border-green-500 bg-green-500 flex items-center justify-center'
          : 'border-gray-300'
      }`}
    >
      {completed && <CheckCircle className="h-3 w-3 text-white" />}
    </div>
    <span
      className={completed ? 'line-through text-gray-500' : 'text-gray-900'}
    >
      {text}
    </span>
  </div>
);
