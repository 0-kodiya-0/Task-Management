import React from 'react';
import { Button } from '@/components/shadcn.ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn.ui/card';
import { DemoTask } from '../common/DemoTask';

export const DemoSection: React.FC<{ onTryNow: () => void }> = ({
  onTryNow,
}) => (
  <Card className="max-w-2xl mx-auto shadow-2xl bg-white/80 backdrop-blur-sm border-0 rounded-3xl">
    <CardHeader>
      <CardTitle className="text-center text-2xl text-gray-800">
        See It In Action
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        <DemoTask completed={true} text="Morning workout" />
        <DemoTask completed={false} text="Review project proposal" />
        <DemoTask completed={false} text="Buy groceries" />
      </div>
      <div className="mt-8 text-center">
        <Button
          onClick={onTryNow}
          className="rounded-xl px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          Try It Now
        </Button>
      </div>
    </CardContent>
  </Card>
);
