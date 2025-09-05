import React from 'react';

export const EmptyState: React.FC<{ message: string }> = ({ message }) => (
  <div className="text-center py-16" data-testid="empty-state">
    <div className="bg-gray-100 rounded-full p-4 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
      <span className="text-xl text-gray-400">📝</span>
    </div>
    <p className="text-gray-500 text-sm">{message}</p>
  </div>
);
