import React from 'react';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/shadcn.ui/button';

export const Header: React.FC<{
  onLoginOpen: () => void;
  onRegisterOpen: () => void;
}> = ({ onLoginOpen, onRegisterOpen }) => (
  <header className="bg-white border-b border-gray-200">
    <div className="max-w-6xl mx-auto px-6">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center space-x-2">
          <div className="bg-gray-900 rounded-lg p-1.5">
            <CheckCircle className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-lg font-semibold text-gray-900">TaskFlow</h1>
        </div>
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            onClick={onLoginOpen}
            className="text-gray-600 hover:text-gray-900 h-9 px-4"
            data-testid="sign-in-button"
          >
            Sign In
          </Button>
          <Button
            onClick={onRegisterOpen}
            className="bg-gray-900 hover:bg-gray-800 text-white h-9 px-6"
            data-testid="get-started-button"
          >
            Get Started
          </Button>
        </div>
      </div>
    </div>
  </header>
);
