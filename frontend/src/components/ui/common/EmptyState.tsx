import React from 'react';

export const EmptyState: React.FC<{ message: string }> = ({ message }) => (
  <div className="text-center py-16" data-testid="empty-state">
    <div className="bg-gray-100/60 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
      <span className="text-2xl text-gray-400">📝</span>
    </div>
    <p className="text-gray-500 text-lg">{message}</p>
  </div>
);
