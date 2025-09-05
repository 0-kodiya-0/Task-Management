import '@testing-library/jest-dom';
import React, { type ReactElement } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { Dialog, DialogContent } from '@/components/shadcn.ui/dialog';

// Wrapper with all providers needed for testing
const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <BrowserRouter>
      <AuthProvider>{children}</AuthProvider>
    </BrowserRouter>
  );
};

// Wrapper without Router for components that manage their own routing
const ProvidersWithoutRouter = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return <AuthProvider>{children}</AuthProvider>;
};

// Wrapper component to provide Dialog context
export const DialogWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <Dialog open={true}>
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'> & { withoutRouter?: boolean }
) => {
  const { withoutRouter, ...renderOptions } = options || {};
  const wrapper = withoutRouter ? ProvidersWithoutRouter : AllTheProviders;

  return render(ui, { wrapper, ...renderOptions });
};

// Re-export everything from RTL
export * from '@testing-library/react';
export * from '@testing-library/user-event';
export { customRender as render };
