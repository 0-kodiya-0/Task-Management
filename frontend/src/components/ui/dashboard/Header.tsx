import React from 'react';
import { LogOut, User } from 'lucide-react';
import { Button } from '@/components/shadcn.ui/button';

export const Header: React.FC<{
  userName: string;
  onLogout: () => void;
}> = ({ userName, onLogout }) => (
  <header className="bg-white/80 backdrop-blur-sm border-b border-gray-100">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full p-2">
            <User className="h-5 w-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <h1
              className="text-lg font-semibold text-gray-900"
              data-testid="user-name-welcome"
            >
              Welcome back, {userName}
            </h1>
            <p className="text-sm text-gray-600">
              Manage your tasks efficiently
            </p>
          </div>
          <div className="sm:hidden">
            <h1
              className="text-lg font-semibold text-gray-900"
              data-testid="user-name-hi"
            >
              Hi, {userName}
            </h1>
          </div>
        </div>
        <Button
          variant="ghost"
          onClick={onLogout}
          size="sm"
          className="rounded-full"
          data-testid="logout-button"
        >
          <LogOut className="h-4 w-4 mr-2" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </div>
  </header>
);
