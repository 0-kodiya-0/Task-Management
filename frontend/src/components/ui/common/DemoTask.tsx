import React from 'react';
import { CheckCircle } from 'lucide-react';

export const DemoTask: React.FC<{
  completed: boolean;
  text: string;
}> = ({ completed, text }) => (
  <div className="flex items-center space-x-3 p-4 bg-gray-50/60 backdrop-blur-sm rounded-xl transition-all hover:bg-white/60">
    <div
      className={`h-5 w-5 rounded-lg border-2 flex items-center justify-center transition-all ${
        completed
          ? 'border-green-500 bg-green-500'
          : 'border-gray-300 hover:border-gray-400'
      }`}
    >
      {completed && <CheckCircle className="h-3 w-3 text-white" />}
    </div>
    <span
      className={`transition-all ${
        completed ? 'line-through text-gray-500' : 'text-gray-900'
      }`}
    >
      {text}
    </span>
  </div>
);
