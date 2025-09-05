import React from 'react';
import { LogOut, User } from 'lucide-react';
import { Button } from '@/components/shadcn.ui/button';

export const Header: React.FC<{
  userName: string;
  onLogout: () => void;
}> = ({ userName, onLogout }) => (
  <header className="bg-white border-b border-gray-200">
    <div className="max-w-4xl mx-auto px-6">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center space-x-3">
          <div className="bg-gray-900 rounded-lg p-2">
            <User className="h-4 w-4 text-white" />
          </div>
          <div>
            <h1
              className="text-sm font-semibold text-gray-900"
              data-testid="user-name-welcome"
            >
              {userName}
            </h1>
            <p className="text-xs text-gray-500">Task Manager</p>
          </div>
        </div>
        <Button
          variant="ghost"
          onClick={onLogout}
          size="sm"
          className="text-gray-600 hover:text-gray-900 h-9 px-3"
          data-testid="logout-button"
        >
          <LogOut className="h-4 w-4 mr-2" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </div>
  </header>
);
