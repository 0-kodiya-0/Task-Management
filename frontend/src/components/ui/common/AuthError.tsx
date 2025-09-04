import React from 'react';
import { ErrorMessage } from './ErrorMessage';

export const AuthError: React.FC<{ error: string }> = ({ error }) => (
  <ErrorMessage message={error} />
);
