import React from 'react';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/shadcn.ui/button';

export const Header: React.FC<{
  userName: string;
  onLogout: () => void;
}> = ({ userName, onLogout }) => (
  <header className="bg-white shadow-sm border-b">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            Welcome back, {userName}
          </h1>
          <p className="text-sm text-gray-600">Manage your tasks efficiently</p>
        </div>
        <Button variant="ghost" onClick={onLogout} size="sm">
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  </header>
);
