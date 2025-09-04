import React from 'react';

export const EmptyState: React.FC<{ message: string }> = ({ message }) => (
  <div className="text-center py-12">
    <p className="text-gray-500">{message}</p>
  </div>
);
