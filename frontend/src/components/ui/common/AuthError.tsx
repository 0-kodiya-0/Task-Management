import React from 'react';
import { ErrorMessage } from './ErrorMessage';

export const AuthError: React.FC<{ error: string }> = ({ error }) => (
  <ErrorMessage
    message={error}
    className="bg-red-50/80 text-red-700 p-4 rounded-xl text-sm backdrop-blur-sm border border-red-100"
  />
);
