import React from 'react';

export const ErrorMessage: React.FC<{ message: string }> = ({ message }) => (
  <div className="bg-red-50 text-red-700 p-3 rounded-md mb-6 text-sm">
    {message}
  </div>
);
