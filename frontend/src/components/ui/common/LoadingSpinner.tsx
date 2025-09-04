import React from 'react';

export const LoadingSpinner: React.FC<{ message?: string }> = ({
  message = 'Loading...',
}) => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50/50 via-slate-50 to-indigo-50/50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-10 w-10 border-b-3 border-blue-600 mx-auto mb-4" />
      <p className="text-gray-600 text-lg">{message}</p>
    </div>
  </div>
);
