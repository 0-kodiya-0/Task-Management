import React from 'react';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/shadcn.ui/button';

export const Header: React.FC<{
  onLoginOpen: () => void;
  onRegisterOpen: () => void;
}> = ({ onLoginOpen, onRegisterOpen }) => (
  <header className="bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl p-2">
            <CheckCircle className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-900">TaskFlow</h1>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            onClick={onLoginOpen}
            className="rounded-xl"
            data-testid="sign-in-button"
          >
            Sign In
          </Button>
          <Button
            onClick={onRegisterOpen}
            className="rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            data-testid="get-started-button"
          >
            Get Started
          </Button>
        </div>
      </div>
    </div>
  </header>
);
