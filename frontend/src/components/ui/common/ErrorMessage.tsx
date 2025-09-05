import React from 'react';

export const ErrorMessage: React.FC<{
  message: string;
  className?: string;
}> = ({ message, className }) => (
  <div
    className={
      className ||
      'bg-red-50 text-red-700 p-3 rounded border border-red-200 text-sm'
    }
    data-testid="error-message"
  >
    {message}
  </div>
);
